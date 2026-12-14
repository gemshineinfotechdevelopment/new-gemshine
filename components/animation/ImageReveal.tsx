"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { mediaQueries } from "@/lib/design-tokens";
import { useMedia } from "@/lib/hooks";
import { EASE_SHARP } from "@/lib/motion/framer";

export interface ImageRevealProps {
  children: ReactNode;
  axis?: "vertical" | "horizontal";
  delay?: number;
  duration?: number;
  className?: string;
}

/**
 * Masked image & visual container reveal using smooth clip-path + restrained subtle zoom.
 */
export function ImageReveal({
  children,
  axis = "vertical",
  delay = 0,
  duration = 0.95,
  className = "",
}: ImageRevealProps) {
  const reduced = useReducedMotion();
  const isMobile = useMedia(mediaQueries.mobile);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const hiddenClip =
    axis === "horizontal"
      ? "inset(0% 14% 0% 0% round 14px)"
      : "inset(10% 0% 10% 0% round 14px)";

  return (
    <motion.div
      className={className}
      initial={{
        clipPath: hiddenClip,
        opacity: 0,
        scale: isMobile ? 1.02 : 1.05,
      }}
      whileInView={{
        clipPath: "inset(0% 0% 0% 0% round 14px)",
        opacity: 1,
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: isMobile ? Math.min(duration, 0.78) : duration,
        delay: Math.min(delay, 0.3),
        ease: EASE_SHARP,
      }}
    >
      {children}
    </motion.div>
  );
}
