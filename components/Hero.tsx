"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef, type MouseEvent } from "react";
import {
  ensureGsapPlugins,
  gsap,
  GSAP_EASE,
  NO_REDUCED_MOTION_QUERY,
  useGSAP,
} from "@/lib/motion/gsap";
import { useSmoothScroll } from "./animation";
import { HeroVisual } from "./hero/HeroVisual";

const ambientParticles = [
  { left: "8%", top: "22%", size: 2, duration: "16s", delay: "0s" },
  { left: "16%", top: "68%", size: 2.5, duration: "22s", delay: "1.4s" },
  { left: "26%", top: "36%", size: 1.5, duration: "19s", delay: "2.8s" },
  { left: "38%", top: "78%", size: 2, duration: "24s", delay: "0.7s" },
  { left: "48%", top: "18%", size: 2, duration: "20s", delay: "3.1s" },
  { left: "58%", top: "64%", size: 1.5, duration: "17s", delay: "1.9s" },
  { left: "68%", top: "28%", size: 2.5, duration: "25s", delay: "0.4s" },
  { left: "78%", top: "74%", size: 2, duration: "21s", delay: "2.3s" },
  { left: "86%", top: "42%", size: 1.5, duration: "18s", delay: "1.1s" },
  { left: "92%", top: "16%", size: 2, duration: "23s", delay: "3.6s" },
] as const;

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      if (!rootRef.current) return;
      ensureGsapPlugins();

      const mm = gsap.matchMedia(rootRef);

      mm.add(NO_REDUCED_MOTION_QUERY, () => {
        // 1-10. Coordinated Hero Entrance Timeline
        const tl = gsap.timeline({
          defaults: { ease: GSAP_EASE.enterprise },
        });

        tl.from("[data-hero-bg]", {
          opacity: 0,
          duration: 1,
          ease: "power2.out",
          clearProps: "opacity",
        })
          .from(
            "[data-hero-eyebrow]",
            {
              y: 20,
              opacity: 0,
              duration: 0.55,
              clearProps: "transform,opacity",
            },
            0.22,
          )
          .from(
            "[data-hero-line]",
            {
              y: 60,
              clipPath: "inset(0 0 100% 0)",
              opacity: 0,
              duration: 0.78,
              stagger: 0.14,
              ease: GSAP_EASE.smooth,
              clearProps: "transform,clipPath,opacity",
            },
            0.34,
          )
          .from(
            "[data-hero-desc]",
            {
              y: 22,
              opacity: 0,
              duration: 0.6,
              clearProps: "transform,opacity",
            },
            "-=0.35",
          )
          .from(
            "[data-hero-cta]",
            {
              y: 18,
              opacity: 0,
              duration: 0.5,
              stagger: 0.12,
              clearProps: "transform,opacity",
            },
            "-=0.32",
          )
          .from(
            "[data-hero-visual]",
            {
              scale: 0.85,
              opacity: 0,
              duration: 0.85,
              ease: GSAP_EASE.enterprise,
              clearProps: "transform,opacity",
            },
            0.42,
          );
      });

      // Tablet & Desktop (>= 768px): richer multi-layer scroll transition
      mm.add(`${NO_REDUCED_MOTION_QUERY} and (min-width: 768px)`, () => {
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        scrollTl
          .to("[data-hero-copy]", { y: -42, opacity: 0.35, ease: "none" }, 0)
          .to("[data-hero-bg-scale]", { scale: 1.07, ease: "none" }, 0)
          .to("[data-hero-scroll-fade]", { y: -24, opacity: 0.25, ease: "none" }, 0);
      });

      // Mobile (< 768px): restrained opacity & Y drift without large-container scaling
      mm.add(`${NO_REDUCED_MOTION_QUERY} and (max-width: 767px)`, () => {
        const mobileScrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        mobileScrollTl
          .to("[data-hero-copy]", { y: -16, opacity: 0.72, ease: "none" }, 0)
          .to("[data-hero-scroll-fade]", { y: -12, opacity: 0.78, ease: "none" }, 0);
      });

      // Desktop-only fine pointer parallax (max 12px displacement)
      mm.add(`${NO_REDUCED_MOTION_QUERY} and (pointer: fine) and (min-width: 1024px)`, () => {
        const el = parallaxRef.current;
        if (!el) return;

        const moveX = gsap.quickTo(el, "x", { duration: 0.75, ease: "power3.out" });
        const moveY = gsap.quickTo(el, "y", { duration: 0.75, ease: "power3.out" });

        const onPointerMove = (e: PointerEvent) => {
          const nx = (e.clientX / window.innerWidth - 0.5) * 2;
          const ny = (e.clientY / window.innerHeight - 0.5) * 2;
          moveX(nx * 12);
          moveY(ny * 12);
        };

        const onPointerLeave = () => {
          moveX(0);
          moveY(0);
        };

        window.addEventListener("pointermove", onPointerMove, { passive: true });
        document.addEventListener("pointerleave", onPointerLeave);

        return () => {
          window.removeEventListener("pointermove", onPointerMove);
          document.removeEventListener("pointerleave", onPointerLeave);
        };
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  const handleAnchorClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    scrollTo(target, { offset: -72 });
    history.replaceState(null, "", `/#${id}`);
  };

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative flex min-h-[90vh] items-center overflow-hidden bg-[#050B18] pt-[74px] md:pt-[84px] lg:min-h-screen"
    >
      {/* Cinematic Multi-Layered Background */}
      <div data-hero-bg aria-hidden className="pointer-events-none absolute inset-0">
        <div data-hero-bg-scale className="absolute inset-0 will-change-transform">
          {/* Deep navy base gradient */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, #050B18 0%, #071128 52%, #050B18 100%)",
            }}
          />

          {/* Subtle radial blue & cyan glows */}
          <div
            className="absolute -left-36 top-16 h-[480px] w-[480px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(18, 100, 245, 0.22), transparent 68%)",
            }}
          />
          <div
            className="absolute right-[6%] top-[16%] h-[520px] w-[520px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(0, 200, 255, 0.11), transparent 70%)",
            }}
          />

          {/* Animated mesh gradient */}
          <div className="aurora absolute inset-0 opacity-85" />

          {/* Fine architectural grid pattern */}
          <div className="grid-bg absolute inset-0 opacity-80" />

          {/* Subtle floating particles */}
          <div className="absolute inset-0 overflow-hidden">
            {ambientParticles.map((p, idx) => (
              <span
                key={idx}
                className="absolute rounded-full bg-[#00C8FF]"
                style={{
                  left: p.left,
                  top: p.top,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  boxShadow: "0 0 10px rgba(0, 200, 255, 0.65)",
                  animation: `hero-particle-float ${p.duration} ease-in-out ${p.delay} infinite`,
                }}
              />
            ))}
          </div>

          {/* Ultra-subtle noise texture (inline SVG data URI, zero extra HTTP request) */}
          <div
            className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            }}
          />
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] items-center gap-8 px-3.5 py-10 min-[375px]:px-4 min-[481px]:gap-10 min-[481px]:px-6 md:px-8 md:py-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:px-10 lg:py-12 xl:gap-12 xl:px-12">
        {/* Left Column: Eyebrow, Masked Heading, Description, CTAs */}
        <div data-hero-copy className="min-w-0 will-change-transform">
          <div
            data-hero-eyebrow
            className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-[#00C8FF]/30 bg-[#0B1730]/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#00C8FF] min-[375px]:gap-2.5 min-[375px]:px-4 min-[375px]:text-[11px] min-[375px]:tracking-[0.16em] sm:text-xs"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00C8FF] shadow-[0_0_10px_#00C8FF]" />
            <span>NEXT-GENERATION CYBERSECURITY</span>
          </div>

          <h1 className="font-display mt-5 text-[clamp(1.85rem,5.1vw,4.35rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white sm:mt-6">
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block will-change-transform">
                Defend Your{" "}
                <span className="bg-gradient-to-r from-[#00C8FF] via-[#38BDF8] to-[#1264F5] bg-clip-text text-transparent">
                  Digital World.
                </span>
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block will-change-transform">
                Secure Your{" "}
                <span className="text-[#00C8FF]">Future.</span>
              </span>
            </span>
          </h1>

          <p
            data-hero-desc
            className="mt-5 max-w-[58ch] text-base leading-[1.7] text-[#94A3B8] sm:mt-6 sm:text-lg"
          >
            We deliver intelligent cybersecurity solutions that help businesses protect their
            infrastructure, secure digital assets, and stay ahead of evolving threats.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <div data-hero-cta className="w-full sm:w-auto">
              <Link
                href="/#services"
                onClick={(e) => handleAnchorClick(e, "services")}
                className="group relative inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-[10px] border border-[#00C8FF]/45 bg-gradient-to-r from-[#1264F5] via-[#1272F8] to-[#00A3FF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(18,100,245,0.65)] transition-all duration-200 ease-out hover:scale-[1.02] hover:border-[#00C8FF] hover:shadow-[0_16px_38px_-6px_rgba(0,200,255,0.48)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#00C8FF] sm:w-auto sm:text-[15px]"
              >
                <span>Explore Our Services</span>
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-[5px]"
                />
              </Link>
            </div>

            <div data-hero-cta className="w-full sm:w-auto">
              <Link
                href="/#contact"
                onClick={(e) => handleAnchorClick(e, "contact")}
                className="inline-flex min-h-[50px] w-full items-center justify-center rounded-[10px] border border-white/25 bg-transparent px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 ease-out hover:border-[#00C8FF] hover:bg-[#00C8FF]/[0.06] hover:text-[#00C8FF] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#00C8FF] sm:w-auto sm:text-[15px]"
              >
                Talk to Our Experts
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: Animated Cybersecurity Visualization */}
        <div data-hero-visual className="min-w-0 will-change-transform">
          <div data-hero-scroll-fade className="will-change-transform">
            <HeroVisual parallaxRef={parallaxRef} />
          </div>
        </div>
      </div>

      {/* Bottom Seamless Transition Gradient into Next Section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050B18] to-transparent"
      />
    </section>
  );
}
