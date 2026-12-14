"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_ENTERPRISE } from "@/lib/motion/framer";

export interface InteractiveHoverProps {
  children: ReactNode;
  lift?: number;
  scale?: number;
  className?: string;
}

/**
 * Subtle hover micro-interaction wrapper for cards, feature tiles, and interactive containers.
 */
export function InteractiveHover({
  children,
  lift = 3,
  scale = 1,
  className = "",
}: InteractiveHoverProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      whileHover={{ y: -lift, scale }}
      whileTap={{ y: 0, scale: 0.99 }}
      transition={{ duration: 0.2, ease: EASE_ENTERPRISE }}
    >
      {children}
    </motion.div>
  );
}
