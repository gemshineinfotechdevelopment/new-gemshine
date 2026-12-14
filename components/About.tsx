"use client";

import {
  CheckCircle2,
  Compass,
  Cpu,
  Eye,
  Layers,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";
import { useRef } from "react";
import {
  ensureGsapPlugins,
  gsap,
  GSAP_EASE,
  NO_REDUCED_MOTION_QUERY,
  useGSAP,
} from "@/lib/motion/gsap";
import { AboutVisual } from "./about/AboutVisual";
import { Container, EyebrowBadge } from "./ui";

const headingWords = ["Engineering", "Digital", "Trust", "Through", "Innovation."];

const approachPrinciples = [
  {
    title: "Business-Aligned Discovery",
    detail:
      "We begin by understanding your operational workflows, compliance goals, and growth priorities before recommending any architecture.",
  },
  {
    title: "Security-First Engineering",
    detail:
      "From cybersecurity audits and network hardening to custom web and mobile software, security and dependability are built in from day one.",
  },
  {
    title: "Transparent Long-Term Partnership",
    detail:
      "Clear communication, structured documentation, and continuous post-launch support ensure your systems evolve alongside your business.",
  },
] as const;

const pillars = [
  { icon: Cpu, label: "Technology" },
  { icon: ShieldCheck, label: "Security" },
  { icon: Lightbulb, label: "Innovation" },
] as const;

export default function About() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!rootRef.current) return;
      ensureGsapPlugins();

      const mm = gsap.matchMedia(rootRef);

      mm.add(NO_REDUCED_MOTION_QUERY, () => {
        // 1. Masked vertical clip reveal + subtle zoom settle over 1.1s
        gsap.from("[data-about-visual-in]", {
          clipPath: "inset(10% 0% 10% 0% round 16px)",
          scale: 1.08,
          opacity: 0,
          duration: 1.1,
          ease: GSAP_EASE.enterprise,
          clearProps: "clipPath,transform,opacity",
          scrollTrigger: {
            trigger: "[data-about-visual-in]",
            start: "top 86%",
            once: true,
          },
        });

        // 2. Heading word-by-word masked reveal (stagger ~0.04s)
        gsap.from("[data-about-word]", {
          yPercent: 110,
          opacity: 0,
          duration: 0.65,
          stagger: 0.04,
          ease: GSAP_EASE.smooth,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-about-heading]",
            start: "top 86%",
            once: true,
          },
        });

        // 3. Description fade up (y: 30 -> 0, duration: 0.7s)
        gsap.from("[data-about-desc]", {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: GSAP_EASE.enterprise,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-about-desc]",
            start: "top 88%",
            once: true,
          },
        });

        // 4. Who We Are & Approach blocks
        gsap.utils.toArray<HTMLElement>("[data-about-block]").forEach((el) => {
          gsap.from(el, {
            y: 26,
            opacity: 0,
            duration: 0.65,
            ease: GSAP_EASE.enterprise,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        });

        // 5. Mission & Vision sequential reveal + small icon scale animation
        const mvTl = gsap.timeline({
          scrollTrigger: {
            trigger: "[data-about-mv]",
            start: "top 84%",
            once: true,
          },
        });

        mvTl
          .from("[data-mv-card]", {
            y: 26,
            opacity: 0,
            duration: 0.6,
            stagger: 0.18,
            ease: GSAP_EASE.enterprise,
            clearProps: "transform,opacity",
          })
          .from(
            "[data-mv-icon]",
            {
              scale: 0.65,
              opacity: 0,
              duration: 0.45,
              stagger: 0.18,
              ease: "back.out(1.7)",
              clearProps: "transform,opacity",
            },
            0.12,
          );
      });

      // Subtle desktop-only scroll parallax on visual while sticky column tracks content
      mm.add(`${NO_REDUCED_MOTION_QUERY} and (min-width: 1024px)`, () => {
        gsap.fromTo(
          "[data-about-parallax]",
          { y: -14 },
          {
            y: 16,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          },
        );

        gsap.fromTo(
          "[data-about-bg-orb]",
          { yPercent: -8 },
          {
            yPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section
      id="about"
      ref={rootRef}
      aria-labelledby="about-title"
      className="relative overflow-x-clip border-t border-white/10 bg-[#050B18] py-16 md:py-24 lg:py-28"
    >
      {/* Decorative Background Layer (kept overflow-hidden here so sticky works on desktop) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          data-about-bg-orb
          className="absolute -left-28 top-24 h-[440px] w-[440px] rounded-full will-change-transform"
          style={{
            background: "radial-gradient(circle, rgba(18, 100, 245, 0.16), transparent 70%)",
          }}
        />
        <div
          data-about-bg-orb
          className="absolute -right-24 bottom-20 h-[420px] w-[420px] rounded-full will-change-transform"
          style={{
            background: "radial-gradient(circle, rgba(0, 200, 255, 0.10), transparent 70%)",
          }}
        />
        <div className="grid-bg absolute inset-0 opacity-45" />
      </div>

      <Container className="relative z-10">
        <div className="grid items-start gap-10 md:gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 xl:gap-16">
          {/* Left Column: Sticky Technology Visual on Desktop (stacks naturally on mobile/tablet) */}
          <div className="min-w-0 lg:sticky lg:top-28">
            <div data-about-parallax className="will-change-transform">
              <div data-about-visual-in className="overflow-hidden rounded-2xl will-change-transform">
                <AboutVisual />
              </div>
            </div>
          </div>

          {/* Right Column: Company Introduction, Who We Are, Mission, Vision, Approach */}
          <div className="min-w-0">
            <EyebrowBadge dot>ABOUT GEMSHINE INFOTECH</EyebrowBadge>

            <h2
              id="about-title"
              data-about-heading
              aria-label="Engineering Digital Trust Through Innovation."
              className="h2 mt-5 text-white"
            >
              <span aria-hidden className="inline-flex flex-wrap gap-x-[0.26em] gap-y-1">
                {headingWords.map((word, idx) => (
                  <span key={idx} className="inline-block overflow-hidden pb-1">
                    <span
                      data-about-word
                      className={`inline-block will-change-transform ${
                        word === "Digital" || word === "Trust"
                          ? "bg-gradient-to-r from-[#00C8FF] to-[#1264F5] bg-clip-text text-transparent"
                          : ""
                      }`}
                    >
                      {word}
                    </span>
                  </span>
                ))}
              </span>
            </h2>

            <p data-about-desc className="lead mt-5 text-[#94A3B8]">
              Gemshine Infotech is a technology-driven company focused on delivering innovative
              digital solutions, software development, and technology services that help businesses
              grow and evolve.
            </p>

            {/* Who We Are */}
            <div
              data-about-block
              className="mt-9 rounded-2xl border border-white/10 bg-[#0B1730]/75 p-4 min-[375px]:p-6 md:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#00C8FF]/30 bg-[#101E35] text-[#00C8FF]">
                  <Layers className="h-4 w-4" aria-hidden />
                </span>
                <h3 className="font-display text-lg font-bold text-white md:text-xl">
                  Who We Are
                </h3>
              </div>
              <p className="mt-3.5 text-sm leading-[1.75] text-[#94A3B8] md:text-[15px]">
                Headquartered in Sivakasi, Tamil Nadu, India, Gemshine Infotech brings together
                cybersecurity auditing, IT infrastructure engineering, custom web and mobile
                application development, and digital growth services under one accountable team. We
                partner with growing organizations to turn everyday operational needs into reliable,
                future-ready digital systems.
              </p>
            </div>

            {/* Our Mission & Our Vision */}
            <div data-about-mv className="mt-6 grid gap-5 sm:grid-cols-2">
              <article
                data-mv-card
                className="group relative rounded-2xl border border-white/10 bg-[#101E35] p-4 transition-all duration-300 hover:border-[#00C8FF]/50 hover:shadow-[0_0_28px_-10px_rgba(0,200,255,0.45)] min-[375px]:p-6"
              >
                <div className="flex items-center gap-3">
                  <span
                    data-mv-icon
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#00C8FF]/35 bg-[#0B1730] text-[#00C8FF] transition-transform duration-300 group-hover:scale-105"
                  >
                    <Compass className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="font-display text-base font-bold text-white md:text-lg">
                    Our Mission
                  </h3>
                </div>
                <p className="mt-3.5 text-sm leading-relaxed text-[#94A3B8]">
                  Deliver innovative, reliable, and scalable digital experiences—from cybersecurity
                  audits and websites to mobile apps and custom software—that make businesses
                  smarter, safer, and more efficient.
                </p>
              </article>

              <article
                data-mv-card
                className="group relative rounded-2xl border border-white/10 bg-[#101E35] p-4 transition-all duration-300 hover:border-[#00C8FF]/50 hover:shadow-[0_0_28px_-10px_rgba(0,200,255,0.45)] min-[375px]:p-6"
              >
                <div className="flex items-center gap-3">
                  <span
                    data-mv-icon
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#00C8FF]/35 bg-[#0B1730] text-[#00C8FF] transition-transform duration-300 group-hover:scale-105"
                  >
                    <Eye className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="font-display text-base font-bold text-white md:text-lg">
                    Our Vision
                  </h3>
                </div>
                <p className="mt-3.5 text-sm leading-relaxed text-[#94A3B8]">
                  Empower every business to reach its full digital potential with the right
                  technology—anchored in quality engineering, complete transparency, and long-term
                  client trust.
                </p>
              </article>
            </div>

            {/* Our Approach */}
            <div
              data-about-block
              className="mt-6 rounded-2xl border border-white/10 bg-[#0B1730]/75 p-4 min-[375px]:p-6 md:p-7"
            >
              <h3 className="font-display text-lg font-bold text-white md:text-xl">
                Our Approach
              </h3>
              <ul className="mt-4 space-y-4">
                {approachPrinciples.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#00C8FF]"
                      aria-hidden
                    />
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold text-white">
                        {item.title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#94A3B8]">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Core Pillars */}
            <ul data-about-block className="mt-6 grid gap-3 sm:grid-cols-3">
              {pillars.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101E35] px-4 py-3.5 transition-colors duration-200 hover:border-[#00C8FF]/40 sm:justify-center"
                >
                  <Icon className="h-5 w-5 shrink-0 text-[#00C8FF]" aria-hidden />
                  <span className="font-display text-sm font-semibold text-white md:text-base">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
