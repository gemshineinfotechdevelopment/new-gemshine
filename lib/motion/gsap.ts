"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";

let pluginsRegistered = false;

/**
 * Registers GSAP plugins exactly once on the client.
 * Safe to call multiple times across modules without duplicate registration.
 */
export function ensureGsapPlugins() {
  if (typeof window === "undefined" || pluginsRegistered) return;
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  ScrollTrigger.config({
    ignoreMobileResize: true,
  });
  pluginsRegistered = true;
}

ensureGsapPlugins();

export { gsap, ScrollTrigger, useGSAP };

export const GSAP_EASE = {
  enterprise: "power3.out",
  snappy: "power2.out",
  smooth: "power4.out",
} as const;

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
export const NO_REDUCED_MOTION_QUERY = "(prefers-reduced-motion: no-preference)";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export interface ScrollRevealOptions {
  selector?: string;
  y?: number;
  x?: number;
  scale?: number;
  duration?: number;
  delay?: number;
  ease?: string;
  start?: string;
  once?: boolean;
  disabled?: boolean;
}

/**
 * Scoped GSAP ScrollTrigger reveal hook with automatic cleanup and reduced-motion guard.
 */
export function useScrollReveal(
  scope: RefObject<HTMLElement | null>,
  options: ScrollRevealOptions = {},
) {
  const {
    selector,
    y = 24,
    x = 0,
    scale = 1,
    duration = 0.65,
    delay = 0,
    ease = GSAP_EASE.enterprise,
    start = "top 86%",
    once = true,
    disabled = false,
  } = options;

  useGSAP(
    () => {
      if (disabled || !scope.current) return;
      ensureGsapPlugins();

      const mm = gsap.matchMedia(scope);
      mm.add(NO_REDUCED_MOTION_QUERY, () => {
        const targets = selector ? gsap.utils.toArray<HTMLElement>(selector) : scope.current;
        if (!targets || (Array.isArray(targets) && targets.length === 0)) return;

        gsap.from(targets, {
          y,
          x,
          scale,
          opacity: 0,
          duration,
          delay,
          ease,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: scope.current,
            start,
            once,
          },
        });
      });

      return () => mm.revert();
    },
    { scope, dependencies: [selector, y, x, scale, duration, delay, ease, start, once, disabled] },
  );
}

export interface StaggerRevealOptions extends ScrollRevealOptions {
  itemSelector?: string;
  stagger?: number;
}

/**
 * Scoped GSAP ScrollTrigger stagger hook for card grids, lists, and feature rows.
 */
export function useStaggerReveal(
  scope: RefObject<HTMLElement | null>,
  options: StaggerRevealOptions = {},
) {
  const {
    itemSelector = "[data-stagger-item]",
    y = 26,
    x = 0,
    scale = 0.98,
    duration = 0.6,
    stagger = 0.08,
    delay = 0,
    ease = GSAP_EASE.enterprise,
    start = "top 85%",
    once = true,
    disabled = false,
  } = options;

  useGSAP(
    () => {
      if (disabled || !scope.current) return;
      ensureGsapPlugins();

      const mm = gsap.matchMedia(scope);
      mm.add(NO_REDUCED_MOTION_QUERY, () => {
        const items = gsap.utils.toArray<HTMLElement>(itemSelector);
        if (items.length === 0) return;

        gsap.from(items, {
          y,
          x,
          scale,
          opacity: 0,
          duration,
          delay,
          stagger,
          ease,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: scope.current,
            start,
            once,
          },
        });
      });

      return () => mm.revert();
    },
    {
      scope,
      dependencies: [itemSelector, y, x, scale, duration, stagger, delay, ease, start, once, disabled],
    },
  );
}

export interface TextRevealOptions {
  lineSelector?: string;
  yPercent?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  start?: string;
  scrollTriggered?: boolean;
  disabled?: boolean;
}

/**
 * Masked text reveal hook for headings and hero statements.
 */
export function useTextReveal(
  scope: RefObject<HTMLElement | null>,
  options: TextRevealOptions = {},
) {
  const {
    lineSelector = "[data-text-line]",
    yPercent = 105,
    duration = 0.72,
    stagger = 0.09,
    delay = 0,
    start = "top 88%",
    scrollTriggered = true,
    disabled = false,
  } = options;

  useGSAP(
    () => {
      if (disabled || !scope.current) return;
      ensureGsapPlugins();

      const mm = gsap.matchMedia(scope);
      mm.add(NO_REDUCED_MOTION_QUERY, () => {
        const lines = gsap.utils.toArray<HTMLElement>(lineSelector);
        const targets = lines.length > 0 ? lines : scope.current;
        if (!targets) return;

        gsap.from(targets, {
          yPercent,
          opacity: 0,
          duration,
          stagger,
          delay,
          ease: GSAP_EASE.smooth,
          clearProps: "transform,opacity",
          ...(scrollTriggered
            ? {
                scrollTrigger: {
                  trigger: scope.current,
                  start,
                  once: true,
                },
              }
            : {}),
        });
      });

      return () => mm.revert();
    },
    {
      scope,
      dependencies: [lineSelector, yPercent, duration, stagger, delay, start, scrollTriggered, disabled],
    },
  );
}

export interface ParallaxOptions {
  yPercent?: number;
  scale?: number;
  scrub?: number | boolean;
  start?: string;
  end?: string;
  disableOnMobile?: boolean;
}

/**
 * Scrubbed GSAP ScrollTrigger parallax hook for subtle depth layers.
 */
export function useParallax(
  scope: RefObject<HTMLElement | null>,
  options: ParallaxOptions = {},
) {
  const {
    yPercent = -12,
    scale = 1,
    scrub = 0.8,
    start = "top bottom",
    end = "bottom top",
    disableOnMobile = true,
  } = options;

  useGSAP(
    () => {
      if (!scope.current) return;
      ensureGsapPlugins();

      const mm = gsap.matchMedia(scope);
      const query = disableOnMobile
        ? `${NO_REDUCED_MOTION_QUERY} and (min-width: 768px)`
        : NO_REDUCED_MOTION_QUERY;

      mm.add(query, () => {
        gsap.to(scope.current, {
          yPercent,
          scale,
          ease: "none",
          scrollTrigger: {
            trigger: scope.current,
            start,
            end,
            scrub,
          },
        });
      });

      return () => mm.revert();
    },
    { scope, dependencies: [yPercent, scale, scrub, start, end, disableOnMobile] },
  );
}
