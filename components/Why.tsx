"use client";

import { animate, useInView } from "framer-motion";
import {
  Compass,
  Headset,
  Layers,
  Lightbulb,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef } from "react";
import {
  ensureGsapPlugins,
  gsap,
  GSAP_EASE,
  NO_REDUCED_MOTION_QUERY,
  prefersReducedMotion,
  useGSAP,
} from "@/lib/motion/gsap";
import { services, verifiedStats } from "@/lib/site";
import { Container, EyebrowBadge } from "./ui";

interface WhyCard {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  tier: "featured" | "medium" | "compact";
  spanClass: string;
  tag: string;
}

const whyCards: WhyCard[] = [
  {
    id: "experienced-technical-team",
    title: "Experienced Technical Team",
    description:
      "A multidisciplinary engineering and IT team in Sivakasi uniting cybersecurity auditing, infrastructure administration, modern web development, and mobile app engineering under one accountable roof.",
    icon: Users,
    tier: "featured",
    spanClass: "md:col-span-1 lg:col-span-6 lg:row-span-2",
    tag: "Core Advantage",
  },
  {
    id: "customer-centric-approach",
    title: "Customer-Centric Approach",
    description:
      "We begin every engagement by understanding your operational priorities, workflows, and budget—shaping practical technology decisions around your real business goals.",
    icon: Compass,
    tier: "medium",
    spanClass: "md:col-span-1 lg:col-span-6",
    tag: "Alignment",
  },
  {
    id: "scalable-technology-solutions",
    title: "Scalable Technology Solutions",
    description:
      "From responsive corporate platforms and e-commerce systems to multi-branch network hardening, our architectures are built to expand seamlessly as your organization grows.",
    icon: Layers,
    tier: "medium",
    spanClass: "md:col-span-1 lg:col-span-6",
    tag: "Architecture",
  },
  {
    id: "quality-driven-development",
    title: "Quality-Driven Development",
    description:
      "Clean engineering standards, cross-device testing, and security-conscious coding practices ensure reliable performance across every deliverable.",
    icon: ShieldCheck,
    tier: "compact",
    spanClass: "md:col-span-1 lg:col-span-4",
    tag: "Precision",
  },
  {
    id: "reliable-technical-support",
    title: "Reliable Technical Support",
    description:
      "Responsive remote and on-site IT assistance, system patching, backup verification, and ongoing maintenance that keep daily operations running smoothly.",
    icon: Headset,
    tier: "compact",
    spanClass: "md:col-span-1 lg:col-span-4",
    tag: "Continuity",
  },
  {
    id: "continuous-innovation",
    title: "Continuous Innovation",
    description:
      "Ongoing adoption of modern frameworks, proactive security best practices, and smarter automation so your digital infrastructure never falls behind.",
    icon: Lightbulb,
    tier: "compact",
    spanClass: "md:col-span-1 lg:col-span-4",
    tag: "Evolution",
  },
];

// Fallback strictly uses factual counts verified directly from the codebase when verifiedStats is empty.
const capabilityCount = services.reduce((sum, s) => sum + s.items.length, 0);
const codebaseVerifiedStats: { value: number; suffix: string; label: string }[] = [
  { value: services.length, suffix: "", label: "Core Service Practices" },
  { value: capabilityCount, suffix: "", label: "Specialized Capabilities" },
  { value: 4, suffix: "", label: "Security Lifecycle Phases" },
  { value: 6, suffix: "", label: "Cyber Defense Pillars" },
];

function AnimatedCounter({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const numRef = useRef<HTMLSpanElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { once: true, amount: 0.3 });

  useEffect(() => {
    if (!inView || !numRef.current) return;

    if (prefersReducedMotion()) {
      numRef.current.textContent = `${value}${suffix}`;
      return;
    }

    const controls = animate(0, value, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (latest) => {
        if (numRef.current) {
          numRef.current.textContent = `${Math.round(latest)}${suffix}`;
        }
      },
    });

    return () => controls.stop();
  }, [inView, value, suffix]);

  return (
    <div
      ref={wrapRef}
      className="flex flex-col-reverse rounded-xl border border-white/10 bg-[#0B1730]/80 p-4 min-[375px]:p-5 md:p-6"
    >
      <dt className="mt-2 text-xs font-medium uppercase tracking-[0.1em] text-[#94A3B8] md:text-[13px]">
        {label}
      </dt>
      <dd className="font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
        <span ref={numRef} className="text-[#00C8FF]">
          0{suffix}
        </span>
      </dd>
    </div>
  );
}

function FeaturedTechVisual() {
  return (
    <div className="relative mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#050B18]/85 p-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5 font-mono text-[10px] text-[#94A3B8]">
        <span className="inline-flex items-center gap-1.5 text-[#00C8FF]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00C8FF]" />
          INTEGRATED STACK
        </span>
        <span>IT &middot; SECURITY &middot; WEB &middot; MOBILE</span>
      </div>

      <svg aria-hidden viewBox="0 0 380 120" className="my-2 h-28 w-full" fill="none">
        <path
          d="M40 90 L124 44 L190 70 L262 32 L340 76"
          stroke="#1264F5"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <path
          d="M40 90 L124 44 L190 70 L262 32 L340 76"
          stroke="#00C8FF"
          strokeWidth="1.75"
          strokeDasharray="8 18"
          strokeLinecap="round"
          style={{ animation: "hero-dash-flow 3.4s linear infinite" }}
        />
        {[
          [40, 90],
          [124, 44],
          [190, 70],
          [262, 32],
          [340, 76],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="9" fill="#1264F5" fillOpacity="0.2" />
            <circle cx={cx} cy={cy} r="4.5" fill="#0B1730" stroke="#00C8FF" strokeWidth="1.5" />
          </g>
        ))}
      </svg>

      <div className="grid grid-cols-2 gap-2 font-mono text-[10px] sm:grid-cols-4">
        {["Security Audit", "Cloud & IT", "Web Systems", "Mobile Apps"].map((pill) => (
          <div
            key={pill}
            className="rounded-md border border-white/10 bg-[#101E35] px-2 py-1.5 text-center text-white/85"
          >
            {pill}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Why() {
  const rootRef = useRef<HTMLElement>(null);
  const hasCustomVerified = verifiedStats.length > 0;
  const statsToDisplay = hasCustomVerified ? verifiedStats : codebaseVerifiedStats;

  useGSAP(
    () => {
      if (!rootRef.current) return;
      ensureGsapPlugins();

      const mm = gsap.matchMedia(rootRef);

      mm.add(NO_REDUCED_MOTION_QUERY, () => {
        gsap.from("[data-why-head]", {
          y: 30,
          opacity: 0,
          duration: 0.65,
          ease: GSAP_EASE.enterprise,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-why-head]",
            start: "top 86%",
            once: true,
          },
        });

        gsap.from("[data-why-card]", {
          y: 42,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: GSAP_EASE.enterprise,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-why-grid]",
            start: "top 84%",
            once: true,
          },
        });

        gsap.from("[data-why-icon]", {
          scale: 0.72,
          opacity: 0,
          duration: 0.48,
          stagger: 0.1,
          delay: 0.12,
          ease: "back.out(1.6)",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-why-grid]",
            start: "top 84%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section
      id="why"
      ref={rootRef}
      aria-labelledby="why-title"
      className="relative overflow-hidden border-t border-white/10 bg-[#050B18] py-16 md:py-24 lg:py-28"
    >
      {/* Subtle Ambient Glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(18, 100, 245, 0.14), transparent 70%)",
          }}
        />
        <div className="grid-bg absolute inset-0 opacity-40" />
      </div>

      <Container className="relative z-10">
        {/* Heading */}
        <div data-why-head className="max-w-3xl">
          <EyebrowBadge dot>WHY GEMSHINE</EyebrowBadge>
          <h2 id="why-title" className="h2 mt-4 text-white">
            Technology Expertise. Commitment. Results.
          </h2>
          <p className="lead mt-4 text-[#94A3B8]">
            We combine technical expertise, thoughtful execution, and customer-focused
            collaboration to deliver meaningful digital solutions.
          </p>
        </div>

        {/* Asymmetric Bento Grid:
            Desktop (1024+): 1 Large Featured (6col x 2row) + 2 Medium (6col) + 3 Compact (4col)
            Tablet (768-1023): 2-column grid
            Mobile (320-767): 1-column stack */}
        <div
          data-why-grid
          className="mt-10 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-6"
        >
          {whyCards.map((card) => {
            const Icon = card.icon;
            const isFeatured = card.tier === "featured";

            return (
              <div key={card.id} data-why-card className={`min-w-0 ${card.spanClass}`}>
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0B1730] to-[#081226] p-4 transition-all duration-300 ease-out hover:-translate-y-[5px] hover:border-[#1264F5]/75 hover:shadow-[0_18px_42px_-16px_rgba(18,100,245,0.45)] min-[375px]:p-6 md:p-7">
                  {/* Hover Background Gradient Transition */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#1264F5]/[0.10] via-[#101E35]/40 to-[#00C8FF]/[0.06] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        data-why-icon
                        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-[#101E35] text-[#00C8FF] transition-transform duration-300 ease-out group-hover:scale-110 group-hover:border-[#1264F5]/60"
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                      </span>
                      <span className="rounded-full border border-white/10 bg-[#050B18]/75 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#00C8FF]">
                        {card.tag}
                      </span>
                    </div>

                    <h3
                      className={`font-display mt-5 font-bold tracking-tight text-white ${
                        isFeatured ? "text-2xl md:text-[1.75rem]" : "text-lg md:text-xl"
                      }`}
                    >
                      {card.title}
                    </h3>

                    <p
                      className={`mt-3 leading-relaxed text-[#94A3B8] ${
                        isFeatured ? "text-sm md:text-base" : "text-sm md:text-[15px]"
                      }`}
                    >
                      {card.description}
                    </p>
                  </div>

                  {isFeatured && (
                    <div className="relative z-10">
                      <FeaturedTechVisual />
                    </div>
                  )}

                  {card.tier === "medium" && (
                    <div className="relative z-10 mt-6 flex items-center gap-2 border-t border-white/10 pt-4 font-mono text-[11px] text-[#94A3B8]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1264F5]" />
                      <span>
                        {card.id === "customer-centric-approach"
                          ? "Discovery → Strategy → Implementation"
                          : "Modular Web, Mobile & Security Infrastructure"}
                      </span>
                    </div>
                  )}
                </article>
              </div>
            );
          })}
        </div>

        {/* Verified Statistics Counter Section */}
        <div className="mt-14 border-t border-white/10 pt-10 md:mt-16 md:pt-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#00C8FF]">
              Verified Capabilities &amp; Scope
            </p>
            {!hasCustomVerified && (
              <p className="text-xs text-[#94A3B8]">
                Figures reflect active platform service scope defined in site configuration.
              </p>
            )}
          </div>

          <dl className="grid grid-cols-1 gap-3.5 min-[375px]:grid-cols-2 min-[375px]:gap-4 md:grid-cols-4 md:gap-5">
            {statsToDisplay.map((stat) => (
              <AnimatedCounter key={stat.label} {...stat} />
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
