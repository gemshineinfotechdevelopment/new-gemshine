"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowRight, MessageSquare } from "lucide-react";
import Link from "next/link";
import { useRef, type MouseEvent, type ReactNode } from "react";
import {
  ensureGsapPlugins,
  gsap,
  GSAP_EASE,
  NO_REDUCED_MOTION_QUERY,
  useGSAP,
} from "@/lib/motion/gsap";
import { useSmoothScroll } from "./animation";
import { Container, EyebrowBadge } from "./ui";

const ctaParticles = [
  { left: "12%", top: "24%", size: 2, dur: "16s", delay: "0s" },
  { left: "24%", top: "76%", size: 2.5, dur: "21s", delay: "1.2s" },
  { left: "36%", top: "18%", size: 1.5, dur: "18s", delay: "2.4s" },
  { left: "64%", top: "20%", size: 2, dur: "22s", delay: "0.8s" },
  { left: "78%", top: "72%", size: 2.5, dur: "19s", delay: "1.9s" },
  { left: "88%", top: "32%", size: 1.5, dur: "17s", delay: "2.9s" },
] as const;

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

/**
 * Desktop-only subtle magnetic button wrapper (max 5px movement, disabled on touch & reduced motion).
 */
function CtaMagnetic({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 20 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 20 });

  return (
    <motion.div
      style={reduced ? undefined : { x, y }}
      className={className}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        const rect = e.currentTarget.getBoundingClientRect();
        const dx = (e.clientX - rect.left - rect.width / 2) * 0.12;
        const dy = (e.clientY - rect.top - rect.height / 2) * 0.16;
        x.set(clamp(dx, -5, 5));
        y.set(clamp(dy, -5, 5));
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

export default function CTA() {
  const rootRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      if (!rootRef.current) return;
      ensureGsapPlugins();

      const mm = gsap.matchMedia(rootRef);

      mm.add(NO_REDUCED_MOTION_QUERY, () => {
        const tl = gsap.timeline({
          defaults: { ease: GSAP_EASE.enterprise },
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 80%",
            once: true,
          },
        });

        tl.fromTo(
          "[data-cta-glow]",
          { scale: 0.82, opacity: 0.35 },
          {
            scale: 1.05,
            opacity: 1,
            duration: 1.1,
            ease: "power2.out",
          },
          0,
        )
          .from(
            "[data-cta-eyebrow]",
            {
              y: 20,
              opacity: 0,
              duration: 0.5,
              clearProps: "transform,opacity",
            },
            0.1,
          )
          .from(
            "[data-cta-line]",
            {
              y: 50,
              clipPath: "inset(0 0 100% 0)",
              opacity: 0,
              duration: 0.72,
              stagger: 0.12,
              ease: GSAP_EASE.smooth,
              clearProps: "transform,clipPath,opacity",
            },
            0.18,
          )
          .from(
            "[data-cta-desc]",
            {
              y: 24,
              opacity: 0,
              duration: 0.6,
              clearProps: "transform,opacity",
            },
            "-=0.35",
          )
          .from(
            "[data-cta-btn]",
            {
              y: 18,
              opacity: 0,
              duration: 0.5,
              stagger: 0.12,
              clearProps: "transform,opacity",
            },
            "-=0.3",
          );
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  const handleConsultClick = (e: MouseEvent<HTMLAnchorElement>, preselectConsultation: boolean) => {
    if (preselectConsultation) {
      window.dispatchEvent(
        new CustomEvent("enquire", { detail: "IT Support & Cyber Security Audit" }),
      );
    }

    const contactSection = document.getElementById("contact");
    if (!contactSection) return;

    e.preventDefault();
    scrollTo(contactSection, { offset: -72 });
    history.replaceState(null, "", "/#contact");
  };

  return (
    <section
      id="final-cta"
      ref={rootRef}
      aria-labelledby="cta-title"
      className="relative overflow-hidden border-t border-white/10 bg-[#050B18] py-16 text-center sm:py-24 md:py-28 lg:py-36"
    >
      {/* Multi-Layered Animated Cybersecurity Background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* 1. Slowly moving radial gradient */}
        <div
          data-cta-glow
          className="aurora absolute inset-0 will-change-transform"
          style={{
            background:
              "radial-gradient(58% 70% at 50% 88%, rgba(18, 100, 245, 0.36), transparent 72%), radial-gradient(36% 48% at 50% 10%, rgba(0, 200, 255, 0.14), transparent 70%)",
          }}
        />

        {/* 2. Very subtle drifting grid */}
        <div
          className="absolute inset-0 opacity-65"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse at 50% 50%, #000 22%, transparent 78%)",
            animation: "cta-grid-drift 18s linear infinite",
          }}
        />

        {/* 3. Subtle animated light beams */}
        <div
          className="absolute -top-24 left-1/4 h-[140%] w-40 blur-2xl"
          style={{
            background:
              "linear-gradient(180deg, transparent, rgba(0, 200, 255, 0.11), transparent)",
            animation: "cta-beam-sweep 12s ease-in-out infinite",
          }}
        />
        <div
          className="absolute -top-24 right-1/4 h-[140%] w-36 blur-2xl"
          style={{
            background:
              "linear-gradient(180deg, transparent, rgba(18, 100, 245, 0.14), transparent)",
            animation: "cta-beam-sweep 15s ease-in-out 2s infinite reverse",
          }}
        />

        {/* 4. Slowly rotating abstract circular SVG elements */}
        <svg
          viewBox="0 0 600 600"
          className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 opacity-40 sm:h-[540px] sm:w-[540px] md:h-[680px] md:w-[680px]"
          fill="none"
        >
          <g
            style={{
              transformOrigin: "300px 300px",
              animation: "hero-ring-spin 36s linear infinite",
            }}
          >
            <circle
              cx="300"
              cy="300"
              r="270"
              stroke="rgba(255, 255, 255, 0.10)"
              strokeDasharray="4 12"
            />
            <circle
              cx="300"
              cy="300"
              r="242"
              stroke="#00C8FF"
              strokeOpacity="0.28"
              strokeDasharray="110 260"
              strokeLinecap="round"
            />
          </g>
          <g
            style={{
              transformOrigin: "300px 300px",
              animation: "hero-ring-spin-reverse 44s linear infinite",
            }}
          >
            <circle
              cx="300"
              cy="300"
              r="196"
              stroke="#1264F5"
              strokeOpacity="0.32"
              strokeDasharray="80 180"
              strokeLinecap="round"
            />
          </g>
        </svg>

        {/* 5. Floating particles */}
        {ctaParticles.map((p, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#00C8FF]"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              boxShadow: "0 0 10px rgba(0, 200, 255, 0.7)",
              animation: `hero-particle-float ${p.dur} ease-in-out ${p.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* Centered Enterprise Card Frame */}
      <Container className="relative z-10">
        <div className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-[#0B1730]/75 px-4 py-10 shadow-[0_28px_80px_-24px_rgba(18,100,245,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md min-[375px]:px-6 min-[375px]:py-12 sm:px-10 sm:py-16 md:px-14 md:py-20">
          <div data-cta-eyebrow>
            <EyebrowBadge dot>LET&apos;S BUILD SOMETHING SECURE</EyebrowBadge>
          </div>

          <h2
            id="cta-title"
            className="font-display mx-auto mt-6 max-w-3xl text-[clamp(1.85rem,4.5vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white"
          >
            <span className="block overflow-hidden pb-1">
              <span data-cta-line className="block will-change-transform">
                Your Digital Future Deserves
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span
                data-cta-line
                className="block bg-gradient-to-r from-[#00C8FF] via-[#38BDF8] to-[#1264F5] bg-clip-text text-transparent will-change-transform"
              >
                Stronger Protection.
              </span>
            </span>
          </h2>

          <p
            data-cta-desc
            className="lead mx-auto mt-5 max-w-2xl text-[#94A3B8] sm:mt-6"
          >
            Let&apos;s work together to strengthen your digital infrastructure and build secure,
            scalable technology solutions.
          </p>

          {/* Large Responsive CTA Buttons */}
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:mt-10 sm:flex-row sm:gap-5">
            <CtaMagnetic className="w-full sm:w-auto">
              <div data-cta-btn>
                <Link
                  href="/#contact"
                  onClick={(e) => handleConsultClick(e, true)}
                  className="group relative inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl border border-[#00C8FF]/45 bg-[#1264F5] px-7 py-3.5 text-base font-semibold text-white shadow-[0_14px_34px_-8px_rgba(18,100,245,0.75),inset_0_1px_0_rgba(255,255,255,0.22)] transition-all duration-300 ease-out hover:scale-[1.03] hover:border-[#00C8FF] hover:shadow-[0_18px_44px_-6px_rgba(0,200,255,0.55)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#00C8FF] sm:w-auto"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#00C8FF] via-[#1264F5] to-[#0E53D1] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span className="relative z-10">Get a Free Consultation</span>
                  <ArrowRight
                    aria-hidden
                    className="relative z-10 h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-[5px]"
                  />
                </Link>
              </div>
            </CtaMagnetic>

            <CtaMagnetic className="w-full sm:w-auto">
              <div data-cta-btn>
                <Link
                  href="/#contact"
                  onClick={(e) => handleConsultClick(e, false)}
                  className="group inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-xl border border-white/20 bg-[#050B18]/75 px-7 py-3.5 text-base font-semibold text-white transition-all duration-300 ease-out hover:scale-[1.03] hover:border-[#00C8FF] hover:bg-[#101E35] hover:text-[#00C8FF] hover:shadow-[0_12px_30px_-10px_rgba(0,200,255,0.35)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#00C8FF] sm:w-auto"
                >
                  <MessageSquare className="h-4 w-4 text-[#00C8FF]" aria-hidden />
                  <span>Contact Our Team</span>
                  <ArrowRight
                    aria-hidden
                    className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-[5px]"
                  />
                </Link>
              </div>
            </CtaMagnetic>
          </div>
        </div>
      </Container>
    </section>
  );
}
