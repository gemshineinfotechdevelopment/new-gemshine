import type { HTMLMotionProps, Transition, Variants } from "framer-motion";

/**
 * Shared Framer Motion easing curves, transitions, and variants
 * tuned for crisp enterprise cybersecurity UI.
 */

export const EASE_ENTERPRISE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_SHARP: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 30,
  mass: 0.8,
};

export const SPRING_MAGNETIC: Transition = {
  stiffness: 220,
  damping: 18,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.14 as const,
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay,
      ease: EASE_ENTERPRISE,
    },
  }),
};

export const scaleRevealVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 14 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay,
      ease: EASE_ENTERPRISE,
    },
  }),
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      ease: EASE_ENTERPRISE,
    },
  },
};

export const textMaskVariants: Variants = {
  hidden: { opacity: 0, y: "100%" },
  visible: (delay = 0) => ({
    opacity: 1,
    y: "0%",
    transition: {
      duration: 0.55,
      delay,
      ease: EASE_SHARP,
    },
  }),
};

export const hoverLiftProps: Pick<HTMLMotionProps<"div">, "whileHover" | "whileTap" | "transition"> = {
  whileHover: { y: -3 },
  whileTap: { y: 0, scale: 0.99 },
  transition: { duration: 0.2, ease: EASE_ENTERPRISE },
};

export const buttonTapProps: Pick<HTMLMotionProps<"button">, "whileHover" | "whileTap" | "transition"> = {
  whileHover: { y: -1 },
  whileTap: { scale: 0.98 },
  transition: { duration: 0.16, ease: EASE_ENTERPRISE },
};
