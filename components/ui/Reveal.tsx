"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_ENTERPRISE, VIEWPORT_ONCE } from "@/lib/motion/framer";

/** Scroll reveal for section headings and key blocks. */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={`reveal ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      className={`reveal ${className}`}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.32,
        delay: Math.min(delay, 0.16),
        ease: EASE_ENTERPRISE,
      }}
    >
      {children}
    </motion.div>
  );
}
