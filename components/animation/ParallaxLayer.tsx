"use client";

import { useRef, type ReactNode } from "react";
import { useParallax, type ParallaxOptions } from "@/lib/motion/gsap";

export interface ParallaxLayerProps extends ParallaxOptions {
  children: ReactNode;
  className?: string;
}

/**
 * Scoped GSAP ScrollTrigger parallax container with automatic cleanup and mobile/reduced-motion guards.
 */
export function ParallaxLayer({
  children,
  className = "",
  yPercent = -10,
  scale = 1,
  scrub = 0.8,
  start = "top bottom",
  end = "bottom top",
  disableOnMobile = true,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useParallax(ref, {
    yPercent,
    scale,
    scrub,
    start,
    end,
    disableOnMobile,
  });

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
