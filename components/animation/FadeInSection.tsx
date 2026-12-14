"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_ENTERPRISE } from "@/lib/motion/framer";

export interface FadeInSectionProps {
  children: ReactNode;
  variant?: "rise" | "scale";
  y?: number;
  delay?: number;
  duration?: number;
  className?: string;
}

/**
 * Reusable mobile-optimized section & block entrance:
 * - "rise": opacity 0 -> 1, subtle vertical lift (restrained automatically on mobile)
 * - "scale": scale 0.94 -> 1 + opacity 0 -> 1
 */
export function FadeInSection({
  children,
  variant = "rise",
  y = 28,
  delay = 0,
  duration = 0.72,
  className = "",
}: FadeInSectionProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={`reveal ${className}`}>{children}</div>;
  }

  const initial =
    variant === "scale"
      ? { opacity: 0, scale: 0.94, y: 12 }
      : { opacity: 0, y };

  return (
    <motion.div
      className={`reveal ${className}`}
      initial={initial}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration,
        delay: Math.min(delay, 0.35),
        ease: EASE_ENTERPRISE,
      }}
    >
      {children}
    </motion.div>
  );
}
