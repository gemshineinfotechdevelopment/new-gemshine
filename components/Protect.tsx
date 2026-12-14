"use client";

import { Activity, Eye, Radar, ShieldCheck, type LucideIcon } from "lucide-react";
import { useRef, useState } from "react";
import {
  ensureGsapPlugins,
  gsap,
  GSAP_EASE,
  NO_REDUCED_MOTION_QUERY,
  prefersReducedMotion,
  ScrollTrigger,
  useGSAP,
} from "@/lib/motion/gsap";
import { useSmoothScroll } from "./animation";
import {
  ProtectStepVisual,
  type ProtectStepKey,
} from "./protect/ProtectStepVisuals";
import { Container, EyebrowBadge } from "./ui";

interface ProtectStep {
  key: ProtectStepKey;
  stepLabel: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const protectSteps: ProtectStep[] = [
  {
    key: "detect",
    stepLabel: "STEP 01",
    title: "DETECT",
    description:
      "Identify suspicious activities, security weaknesses, and potential threats across your digital environment.",
    icon: Radar,
  },
  {
    key: "analyze",
    stepLabel: "STEP 02",
    title: "ANALYZE",
    description:
      "Evaluate identified risks, investigate vulnerabilities, and understand potential security impacts.",
    icon: Activity,
  },
  {
    key: "protect",
    stepLabel: "STEP 03",
    title: "PROTECT",
    description:
      "Implement security measures and protection strategies to strengthen your infrastructure.",
    icon: ShieldCheck,
  },
  {
    key: "monitor",
    stepLabel: "STEP 04",
    title: "MONITOR",
    description:
      "Maintain visibility into your security environment through continuous monitoring and assessment.",
    icon: Eye,
  },
];

export default function Protect() {
  const rootRef = useRef<HTMLElement>(null);
  const desktopStepsRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [activeStep, setActiveStep] = useState(0);
  const hasAnimatedInitial = useRef(false);
  const { scrollTo } = useSmoothScroll();

  // 1. Register ScrollTriggers once (scrubbed progress rail + active step triggers + mobile card reveals)
  useGSAP(
    () => {
      if (!rootRef.current) return;
      ensureGsapPlugins();

      const mm = gsap.matchMedia(rootRef);

      mm.add(NO_REDUCED_MOTION_QUERY, () => {
        gsap.from("[data-protect-head]", {
          y: 28,
          opacity: 0,
          duration: 0.65,
          ease: GSAP_EASE.enterprise,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-protect-head]",
            start: "top 86%",
            once: true,
          },
        });
      });

      // Desktop sticky scroll storytelling (>= 1024px)
      mm.add("(min-width: 1024px)", () => {
        const stepsContainer = desktopStepsRef.current;
        if (!stepsContainer) return;

        const stepEls = gsap.utils.toArray<HTMLElement>("[data-protect-step]");
        const progressEl = stepsContainer.querySelector<HTMLElement>("[data-protect-progress]");

        if (progressEl && !prefersReducedMotion()) {
          gsap.fromTo(
            progressEl,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: stepsContainer,
                start: "top 45%",
                end: "bottom 65%",
                scrub: 0.35,
              },
            },
          );
        } else if (progressEl) {
          gsap.set(progressEl, { scaleY: 1 });
        }

        stepEls.forEach((stepEl, index) => {
          ScrollTrigger.create({
            trigger: stepEl,
            start: "top 55%",
            end: "bottom 55%",
            onEnter: () => setActiveStep(index),
            onEnterBack: () => setActiveStep(index),
          });
        });
      });

      // Mobile & Tablet (< 1024px) sequential timeline reveal
      mm.add(`${NO_REDUCED_MOTION_QUERY} and (max-width: 1023px)`, () => {
        gsap.utils.toArray<HTMLElement>("[data-protect-mobile-card]").forEach((card) => {
          const badgeIcon = card.querySelector<HTMLElement>("[data-protect-mobile-icon]");
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              once: true,
            },
          });
          tl.from(card, {
            y: 30,
            opacity: 0,
            duration: 0.6,
            ease: GSAP_EASE.enterprise,
            clearProps: "transform,opacity",
          });
          if (badgeIcon) {
            tl.from(
              badgeIcon,
              {
                scale: 0.72,
                opacity: 0,
                duration: 0.42,
                ease: "back.out(1.6)",
                clearProps: "transform,opacity",
              },
              "-=0.35",
            );
          }
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  // 2. Smooth crossfade + scale (0.94 -> 1) + blur-to-sharp visual transition on activeStep change
  useGSAP(
    () => {
      const stage = stageRef.current;
      if (!stage) return;

      const panels = gsap.utils.toArray<HTMLElement>("[data-protect-panel]");
      if (panels.length === 0) return;

      const reduced = prefersReducedMotion();
      gsap.killTweensOf(panels);

      if (!hasAnimatedInitial.current || reduced) {
        hasAnimatedInitial.current = true;
        panels.forEach((panel, idx) => {
          const isCurrent = idx === activeStep;
          gsap.set(panel, {
            opacity: isCurrent ? 1 : 0,
            scale: isCurrent ? 1 : 0.94,
            filter: "blur(0px)",
            pointerEvents: isCurrent ? "auto" : "none",
            zIndex: isCurrent ? 2 : 1,
          });
        });
        return;
      }

      panels.forEach((panel, idx) => {
        const isCurrent = idx === activeStep;
        if (isCurrent) {
          gsap.set(panel, { zIndex: 2, pointerEvents: "auto" });
          gsap.fromTo(
            panel,
            {
              opacity: 0,
              scale: 0.94,
              filter: "blur(8px)",
            },
            {
              opacity: 1,
              scale: 1,
              filter: "blur(0px)",
              duration: 0.6,
              ease: GSAP_EASE.enterprise,
              overwrite: "auto",
            },
          );
        } else {
          gsap.set(panel, { zIndex: 1, pointerEvents: "none" });
          gsap.to(panel, {
            opacity: 0,
            scale: 0.96,
            filter: "blur(6px)",
            duration: 0.45,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
      });
    },
    { scope: stageRef, dependencies: [activeStep] },
  );

  return (
    <section
      id="how-we-protect"
      ref={rootRef}
      aria-labelledby="protect-title"
      className="relative overflow-x-clip border-t border-white/10 bg-[#050B18] py-16 md:py-24 lg:py-28"
    >
      {/* Ambient Background Glow (wrapped in overflow-hidden so desktop sticky works reliably) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/4 top-24 h-[460px] w-[460px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(18, 100, 245, 0.16), transparent 70%)",
          }}
        />
        <div
          className="absolute right-1/4 bottom-24 h-[420px] w-[420px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(0, 200, 255, 0.10), transparent 70%)",
          }}
        />
      </div>

      <Container className="relative z-10">
        {/* Section Heading */}
        <div data-protect-head className="mx-auto max-w-3xl text-center">
          <EyebrowBadge dot>OUR APPROACH</EyebrowBadge>
          <h2 id="protect-title" className="h2 mt-4 text-white">
            From Detection to Protection. Every Step Matters.
          </h2>
          <p className="lead mx-auto mt-4 text-[#94A3B8]">
            A structured, continuous cybersecurity lifecycle built to spot vulnerabilities early,
            harden critical systems, and keep your business resilient.
          </p>
        </div>

        {/* DESKTOP VIEW (1024px+): Two-Column Sticky Storytelling */}
        <div className="mt-16 hidden items-start gap-12 lg:grid lg:grid-cols-[1.04fr_0.96fr] xl:gap-16">
          {/* Left Column: Sticky Visual Stage */}
          <div className="lg:sticky lg:top-28">
            <div
              ref={stageRef}
              className="relative h-[450px] w-full xl:h-[480px]"
            >
              {/* Subtle blue glow behind active visual */}
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-4 rounded-3xl opacity-80"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(18, 100, 245, 0.22), rgba(0, 200, 255, 0.08) 50%, transparent 75%)",
                }}
              />

              {protectSteps.map((step, idx) => (
                <div
                  key={step.key}
                  data-protect-panel
                  aria-hidden={activeStep !== idx}
                  className="absolute inset-0 will-change-[transform,opacity,filter]"
                >
                  <ProtectStepVisual step={step.key} />
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Vertical Progress Track + 4 Vertically Stacked Steps */}
          <div ref={desktopStepsRef} className="relative pl-10 xl:pl-12">
            {/* Vertical Progress Rail */}
            <div
              aria-hidden
              className="absolute bottom-24 left-[15px] top-24 w-0.5 rounded-full bg-white/10"
            >
              <div
                data-protect-progress
                className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#00C8FF] via-[#1264F5] to-[#00C8FF] shadow-[0_0_16px_rgba(0,200,255,0.65)]"
              />
            </div>

            {protectSteps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeStep === idx;

              return (
                <div
                  key={step.key}
                  data-protect-step
                  className="relative flex min-h-[72vh] items-center py-8"
                >
                  {/* Node marker on vertical rail */}
                  <span
                    aria-hidden
                    className={`absolute -left-10 flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-500 xl:-left-12 ${
                      isActive
                        ? "border-[#00C8FF] bg-[#0B1730] text-[#00C8FF] shadow-[0_0_20px_rgba(0,200,255,0.55)]"
                        : "border-white/15 bg-[#050B18] text-white/35"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full transition-colors duration-500 ${
                        isActive ? "bg-[#00C8FF]" : "bg-white/25"
                      }`}
                    />
                  </span>

                  {/* Step Content Card */}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveStep(idx);
                      const steps = desktopStepsRef.current?.querySelectorAll<HTMLElement>("[data-protect-step]");
                      const el = steps?.[idx];
                      if (el) scrollTo(el, { offset: -90 });
                    }}
                    className={`w-full cursor-pointer rounded-2xl border p-7 text-left transition-all duration-500 xl:p-8 ${
                      isActive
                        ? "border-[#00C8FF]/45 bg-[#101E35] shadow-[0_20px_50px_-20px_rgba(18,100,245,0.4)]"
                        : "border-white/10 bg-[#0B1730]/45 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`font-mono text-xs font-bold uppercase tracking-[0.16em] transition-colors duration-500 ${
                          isActive ? "text-[#00C8FF]" : "text-[#94A3B8]/55"
                        }`}
                      >
                        {step.stepLabel}
                      </span>
                      <span
                        className={`grid h-10 w-10 place-items-center rounded-xl border transition-all duration-500 ${
                          isActive
                            ? "border-[#00C8FF]/40 bg-[#0B1730] text-[#00C8FF]"
                            : "border-white/10 bg-[#050B18]/60 text-white/35"
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                    </div>

                    <h3
                      className={`font-display mt-5 text-2xl font-bold tracking-tight transition-colors duration-500 xl:text-3xl ${
                        isActive ? "text-white" : "text-white/45"
                      }`}
                    >
                      {step.stepLabel} &ndash; {step.title}
                    </h3>

                    <p
                      className={`mt-3.5 text-base leading-[1.75] transition-colors duration-500 ${
                        isActive ? "text-[#CBD5E1]" : "text-[#94A3B8]/55"
                      }`}
                    >
                      {step.description}
                    </p>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* MOBILE & TABLET VIEW (< 1024px): Vertical Cards with Visual Above Content */}
        <div className="mt-10 grid gap-6 md:mt-12 md:grid-cols-2 lg:hidden">
          {protectSteps.map((step) => {
            const Icon = step.icon;
            return (
              <article
                key={step.key}
                data-protect-mobile-card
                className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B1730]/75 p-4 min-[375px]:p-5"
              >
                <div className="min-h-[250px] w-full min-[481px]:h-[300px]">
                  <ProtectStepVisual step={step.key} />
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#00C8FF]">
                    {step.stepLabel}
                  </span>
                  <span
                    data-protect-mobile-icon
                    className="grid h-9 w-9 place-items-center rounded-lg border border-[#00C8FF]/30 bg-[#101E35] text-[#00C8FF]"
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                </div>

                <h3 className="font-display mt-3 text-xl font-bold text-white">
                  {step.stepLabel} &ndash; {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
