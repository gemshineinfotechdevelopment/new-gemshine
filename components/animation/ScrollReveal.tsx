"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_ENTERPRISE, VIEWPORT_ONCE } from "@/lib/motion/framer";

type Direction = "up" | "down" | "left" | "right" | "none";

export interface ScrollRevealProps {
  children: ReactNode;
  direction?: Direction;
  distance?: number;
  delay?: number;
  duration?: number;
  className?: string;
}

function getOffset(direction: Direction, distance: number) {
  switch (direction) {
    case "up":
      return { x: 0, y: distance };
    case "down":
      return { x: 0, y: -distance };
    case "left":
      return { x: distance, y: 0 };
    case "right":
      return { x: -distance, y: 0 };
    case "none":
      return { x: 0, y: 0 };
  }
}

/**
 * Scroll-triggered reveal wrapper with automatic reduced-motion support.
 */
export function ScrollReveal({
  children,
  direction = "up",
  distance = 20,
  delay = 0,
  duration = 0.45,
  className = "",
}: ScrollRevealProps) {
  const reduced = useReducedMotion();
  const offset = getOffset(direction, distance);

  if (reduced) {
    return <div className={`reveal ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      className={`reveal ${className}`}
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration,
        delay: Math.min(delay, 0.4),
        ease: EASE_ENTERPRISE,
      }}
    >
      {children}
    </motion.div>
  );
}
