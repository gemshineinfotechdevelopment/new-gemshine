"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion/gsap";

export interface CounterAnimationProps {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

/**
 * Lightweight viewport-triggered numeric counter animation.
 * Triggers once when visible; displays static actual value immediately when reduced motion is enabled.
 */
export function CounterAnimation({
  value,
  suffix = "",
  duration = 1.6,
  className = "",
}: CounterAnimationProps) {
  const numRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(numRef, { once: true, amount: 0.35 });

  useEffect(() => {
    if (!inView || !numRef.current) return;

    if (prefersReducedMotion()) {
      numRef.current.textContent = `${value}${suffix}`;
      return;
    }

    const controls = animate(0, value, {
      duration,
      ease: "easeOut",
      onUpdate: (latest) => {
        if (numRef.current) {
          numRef.current.textContent = `${Math.round(latest)}${suffix}`;
        }
      },
    });

    return () => controls.stop();
  }, [inView, value, suffix, duration]);

  return (
    <span ref={numRef} className={className}>
      0{suffix}
    </span>
  );
}
