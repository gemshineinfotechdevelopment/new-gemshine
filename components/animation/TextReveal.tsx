"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_SHARP, VIEWPORT_ONCE } from "@/lib/motion/framer";

export interface TextRevealProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "p" | "div" | "span";
  delay?: number;
  duration?: number;
  scrollTriggered?: boolean;
  className?: string;
}

/**
 * Clean masked text reveal for display headlines and section headings.
 * Falls back to static visible rendering when prefers-reduced-motion is enabled.
 */
export function TextReveal({
  children,
  as = "div",
  delay = 0,
  duration = 0.55,
  scrollTriggered = true,
  className = "",
}: TextRevealProps) {
  const reduced = useReducedMotion();
  const Tag = as;

  if (reduced) {
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionContent = (
    <motion.span
      className="block"
      initial={{ opacity: 0, y: "100%" }}
      {...(scrollTriggered
        ? { whileInView: { opacity: 1, y: "0%" }, viewport: VIEWPORT_ONCE }
        : { animate: { opacity: 1, y: "0%" } })}
      transition={{
        duration,
        delay,
        ease: EASE_SHARP,
      }}
    >
      {children}
    </motion.span>
  );

  return <Tag className={`overflow-hidden ${className}`}>{MotionContent}</Tag>;
}
