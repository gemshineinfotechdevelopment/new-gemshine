"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { mediaQueries } from "@/lib/design-tokens";
import { useMedia } from "@/lib/hooks";
import { EASE_ENTERPRISE } from "@/lib/motion/framer";

export interface SlideRevealProps {
  children: ReactNode;
  direction?: "left" | "right";
  distance?: number;
  delay?: number;
  duration?: number;
  className?: string;
}

/**
 * Horizontal cinematic side reveal:
 * Automatically restrains slide travel on mobile (<768px) to preserve smooth rhythm without overflow.
 */
export function SlideReveal({
  children,
  direction = "left",
  distance = 32,
  delay = 0,
  duration = 0.72,
  className = "",
}: SlideRevealProps) {
  const reduced = useReducedMotion();
  const isMobile = useMedia(mediaQueries.mobile);

  if (reduced) {
    return <div className={`reveal ${className}`}>{children}</div>;
  }

  const travel = isMobile ? Math.min(distance, 16) : distance;
  const x = direction === "left" ? -travel : travel;

  return (
    <motion.div
      className={`reveal ${className}`}
      initial={{ opacity: 0, x }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: isMobile ? Math.min(duration, 0.62) : duration,
        delay: Math.min(delay, 0.35),
        ease: EASE_ENTERPRISE,
      }}
    >
      {children}
    </motion.div>
  );
}
