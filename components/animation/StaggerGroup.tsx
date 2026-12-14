"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_ENTERPRISE, VIEWPORT_ONCE } from "@/lib/motion/framer";

export interface StaggerGroupProps {
  children: ReactNode;
  stagger?: number;
  delayChildren?: number;
  className?: string;
}

/**
 * Coordinates staggered entrance animations across child <StaggerItem> elements.
 */
export function StaggerGroup({
  children,
  stagger = 0.08,
  delayChildren = 0.04,
  className = "",
}: StaggerGroupProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };

  return (
    <motion.div
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      {children}
    </motion.div>
  );
}

export interface StaggerItemProps {
  children: ReactNode;
  y?: number;
  duration?: number;
  className?: string;
}

export function StaggerItem({
  children,
  y = 18,
  duration = 0.42,
  className = "",
}: StaggerItemProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        ease: EASE_ENTERPRISE,
      },
    },
  };

  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  );
}
