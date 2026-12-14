"use client";

import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Quote, User } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import {
  ensureGsapPlugins,
  gsap,
  GSAP_EASE,
  NO_REDUCED_MOTION_QUERY,
  useGSAP,
} from "@/lib/motion/gsap";
import {
  testimonialPlaceholders,
  verifiedTestimonials,
  type TestimonialItem,
} from "@/lib/testimonials";
import { Container, EyebrowBadge } from "./ui";

const AUTOPLAY_INTERVAL_MS = 5500;
const EASE_IN_OUT: [number, number, number, number] = [0.42, 0, 0.58, 1];

const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 44 : -44,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: EASE_IN_OUT,
    },
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -44 : 44,
    opacity: 0,
    transition: {
      duration: 0.5,
      ease: EASE_IN_OUT,
    },
  }),
};

function ClientAvatar({ item }: { item: TestimonialItem }) {
  if (item.avatar) {
    return (
      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#00C8FF]/40 bg-[#0B1730]">
        <Image
          src={item.avatar}
          alt={item.clientName}
          fill
          sizes="48px"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden
      className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/15 bg-[#0B1730] text-[#00C8FF]"
    >
      <User className="h-5 w-5" />
    </div>
  );
}

export default function Testimonials() {
  const hasVerified = verifiedTestimonials.length > 0;
  const items = hasVerified ? verifiedTestimonials : testimonialPlaceholders;

  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      ensureGsapPlugins();

      const mm = gsap.matchMedia(sectionRef);
      mm.add(NO_REDUCED_MOTION_QUERY, () => {
        gsap.from("[data-testimonials-head]", {
          y: 26,
          opacity: 0,
          duration: 0.65,
          ease: GSAP_EASE.enterprise,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-testimonials-head]",
            start: "top 86%",
            once: true,
          },
        });

        gsap.from("[data-testimonial-featured]", {
          y: 30,
          scale: 0.96,
          opacity: 0,
          duration: 0.72,
          ease: GSAP_EASE.enterprise,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-testimonial-featured]",
            start: "top 86%",
            once: true,
          },
        });

        gsap.from("[data-testimonial-support]", {
          y: 24,
          opacity: 0,
          duration: 0.58,
          stagger: 0.1,
          ease: GSAP_EASE.enterprise,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-testimonial-featured]",
            start: "top 84%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  const goTo = useCallback(
    (nextIdx: number, dir?: number) => {
      const normalized = (nextIdx + items.length) % items.length;
      if (normalized === index) return;
      setDirection(dir ?? (normalized > index ? 1 : -1));
      setIndex(normalized);
    },
    [index, items.length],
  );

  const goNext = useCallback(() => {
    goTo(index + 1, 1);
  }, [goTo, index]);

  const goPrev = useCallback(() => {
    goTo(index - 1, -1);
  }, [goTo, index]);

  // Pause autoplay when browser tab becomes inactive
  useEffect(() => {
    const onVisibilityChange = () => {
      setIsTabHidden(document.visibilityState === "hidden");
    };
    onVisibilityChange();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  const canAutoplay =
    items.length > 1 && !reduced && !isHovered && !isTabHidden && !userPaused;

  useEffect(() => {
    if (!canAutoplay) return;
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % items.length);
    }, AUTOPLAY_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [canAutoplay, items.length]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) < 48) return;
    if (deltaX < 0) goNext();
    else goPrev();
  };

  const current = items[index];
  const supportingItems = items
    .map((item, idx) => ({ item, idx }))
    .filter(({ idx }) => idx !== index);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      aria-labelledby="testimonials-title"
      className="relative overflow-hidden border-t border-white/10 bg-[#050B18] py-16 md:py-24 lg:py-28"
    >
      {/* Ambient Radial Glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-20 h-[440px] w-[560px] -translate-x-1/2 rounded-full"
          style={{
            background: "radial-gradient(ellipse, rgba(18, 100, 245, 0.14), transparent 72%)",
          }}
        />
      </div>

      <Container className="relative z-10">
        {/* Heading */}
        <div data-testimonials-head className="mx-auto max-w-3xl text-center">
          <EyebrowBadge dot>CLIENT FEEDBACK</EyebrowBadge>
          <h2 id="testimonials-title" className="h2 mt-4 text-white">
            Built on Trust. Strengthened by Experience.
          </h2>
          <p className="lead mx-auto mt-4 text-[#94A3B8]">
            Our greatest achievement is the trust and confidence our clients place in our work.
          </p>
        </div>

        {/* Carousel Workspace (pauses on hover/focus) */}
        <div
          className="mt-10 md:mt-14"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsHovered(true)}
          onBlurCapture={() => setIsHovered(false)}
        >
          <div className="grid items-stretch gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:gap-8">
            {/* Large Featured Testimonial Card (1 card per view on mobile, touch swipe supported) */}
            <div
              data-testimonial-featured
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              role="region"
              aria-roledescription="carousel"
              aria-label="Client testimonials"
              className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#00C8FF]/30 via-white/10 to-[#1264F5]/35 p-px shadow-[0_24px_60px_-24px_rgba(18,100,245,0.35)]"
            >
              <div className="relative flex h-full min-h-[260px] flex-col justify-between rounded-[calc(1rem-1px)] bg-gradient-to-b from-[#101E35] to-[#0B1730] p-4 min-[375px]:p-6 md:min-h-[340px] md:p-9 lg:p-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#00C8FF]/30 bg-[#050B18]/80 text-[#00C8FF]">
                    <Quote className="h-5 w-5" aria-hidden />
                  </span>

                  <span className="max-w-full rounded-full border border-white/10 bg-[#050B18]/75 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#00C8FF] min-[375px]:text-[11px] min-[375px]:tracking-[0.12em]">
                    {current.isPlaceholder
                      ? `Placeholder · ${current.serviceArea}`
                      : current.serviceArea}
                  </span>
                </div>

                {/* Animated Slide Content (SSR visible at opacity: 1) */}
                <div className="my-6 overflow-hidden">
                  <AnimatePresence initial={false} mode="wait" custom={direction}>
                    <motion.div
                      key={current.id}
                      custom={direction}
                      variants={reduced ? undefined : slideVariants}
                      initial={reduced ? { opacity: 1 } : "enter"}
                      animate="center"
                      exit={reduced ? { opacity: 0 } : "exit"}
                    >
                      <blockquote className="font-display text-lg font-medium leading-[1.6] text-white md:text-xl lg:text-2xl">
                        &ldquo;{current.feedback}&rdquo;
                      </blockquote>

                      <div className="mt-7 flex items-center gap-4 border-t border-white/10 pt-5">
                        <ClientAvatar item={current} />
                        <div className="min-w-0">
                          <p className="font-display truncate text-base font-bold text-white">
                            {current.clientName}
                          </p>
                          <p className="truncate text-sm text-[#94A3B8]">
                            {current.designation} &middot;{" "}
                            <span className="text-[#00C8FF]">{current.companyName}</span>
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Accessible Controls Row */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  {/* Pagination Indicators */}
                  <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
                    {items.map((item, idx) => {
                      const active = idx === index;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          aria-label={`View testimonial ${idx + 1} of ${items.length}`}
                          onClick={() => goTo(idx)}
                          className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                            active
                              ? "w-7 bg-[#00C8FF] shadow-[0_0_10px_rgba(0,200,255,0.6)]"
                              : "w-2 bg-white/25 hover:bg-white/50"
                          }`}
                        />
                      );
                    })}
                  </div>

                  {/* Prev / Autoplay Toggle / Next Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setUserPaused((p) => !p)}
                      aria-label={userPaused ? "Resume autoplay" : "Pause autoplay"}
                      className="grid h-10 w-10 cursor-pointer place-items-center rounded-lg border border-white/10 bg-[#050B18]/80 text-[#94A3B8] transition-colors hover:border-[#00C8FF]/50 hover:text-[#00C8FF]"
                    >
                      {userPaused ? (
                        <Play className="h-4 w-4" aria-hidden />
                      ) : (
                        <Pause className="h-4 w-4" aria-hidden />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous testimonial"
                      className="grid h-10 w-10 cursor-pointer place-items-center rounded-lg border border-white/15 bg-[#050B18]/80 text-white transition-colors hover:border-[#00C8FF] hover:text-[#00C8FF]"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden />
                    </button>

                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next testimonial"
                      className="grid h-10 w-10 cursor-pointer place-items-center rounded-lg border border-white/15 bg-[#050B18]/80 text-white transition-colors hover:border-[#00C8FF] hover:text-[#00C8FF]"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop Supporting Cards Stack (hidden on mobile to preserve strict 1-card-per-view) */}
            <div className="hidden flex-col justify-between gap-4 lg:flex">
              {supportingItems.map(({ item, idx }) => (
                <button
                  key={item.id}
                  type="button"
                  data-testimonial-support
                  onClick={() => goTo(idx)}
                  className="group flex flex-1 cursor-pointer flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1730]/75 p-5 text-left transition-all duration-300 hover:border-[#00C8FF]/45 hover:bg-[#101E35]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#00C8FF]">
                      {item.serviceArea}
                    </span>
                    <Quote
                      className="h-4 w-4 text-white/25 transition-colors group-hover:text-[#00C8FF]"
                      aria-hidden
                    />
                  </div>
                  <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#94A3B8] group-hover:text-white/90">
                    &ldquo;{item.feedback}&rdquo;
                  </p>
                  <p className="mt-3 text-xs font-semibold text-white">
                    {item.clientName}{" "}
                    <span className="font-normal text-[#94A3B8]">&middot; {item.companyName}</span>
                  </p>
                </button>
              ))}
            </div>
          </div>

          {!hasVerified && (
            <p className="mt-5 text-center text-xs text-[#94A3B8]/85">
              Placeholder slots shown until verified client testimonials are added to{" "}
              <code className="rounded bg-[#0B1730] px-1.5 py-0.5 font-mono text-[11px] text-[#00C8FF]">
                lib/testimonials.ts
              </code>
              .
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
