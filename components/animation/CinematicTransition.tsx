"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { EASE_ENTERPRISE } from "@/lib/motion/framer";

/**
 * Smooth non-blocking page route transition (0.35s fade + subtle lift).
 * Preserves SSR readability, handles browser back/forward seamlessly, and skips transform for reduced motion.
 */
export function CinematicTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  if (reduced) {
    return <>{children}</>;
  }

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0.9, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, ease: EASE_ENTERPRISE }}
    >
      {children}
    </motion.div>
  );
}
