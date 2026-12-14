"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { SPRING_MAGNETIC } from "@/lib/motion/framer";

export function Magnetic({
  children,
  glow,
  className = "",
}: {
  children: ReactNode;
  glow?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), SPRING_MAGNETIC);
  const y = useSpring(useMotionValue(0), SPRING_MAGNETIC);

  return (
    <motion.span
      style={{ x, y }}
      className={`${glow ? "glow" : "inline-flex"} ${className}`}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.16);
        y.set((e.clientY - r.top - r.height / 2) * 0.24);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

export type ButtonVariant = "primary" | "secondary" | "ghost" | "cyan";
export type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  ghost: "btn-ghost",
  cyan: "btn-cyan",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "!min-h-10 !px-4 !py-2 !text-xs",
  md: "",
  lg: "!min-h-[52px] !px-6 !py-3.5 !text-base",
};

interface SharedButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Legacy shorthand for variant="ghost" */
  ghost?: boolean;
  magnetic?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  className?: string;
}

type LinkButtonProps = SharedButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof SharedButtonProps> & {
    href: string;
  };

type ActionButtonProps = SharedButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedButtonProps> & {
    href?: undefined;
  };

export type ButtonProps = LinkButtonProps | ActionButtonProps;

/**
 * Reusable enterprise Button component supporting internal Next.js routes,
 * external/hash anchor links, and interactive <button> actions.
 */
export function Button(props: ButtonProps) {
  const {
    children,
    variant,
    size = "md",
    ghost,
    magnetic = true,
    leftIcon,
    rightIcon,
    fullWidth = false,
    className = "",
    ...rest
  } = props;

  const resolvedVariant: ButtonVariant = variant ?? (ghost ? "ghost" : "primary");
  const buttonClasses = `btn ${variantClasses[resolvedVariant]} ${sizeClasses[size]} ${fullWidth ? "w-full" : ""} ${className}`;

  const content = (
    <>
      {leftIcon}
      <span>{children}</span>
      {rightIcon}
    </>
  );

  const wrapMagnetic = (node: ReactNode) => {
    if (!magnetic) return node;
    return (
      <Magnetic glow={resolvedVariant === "primary"} className={fullWidth ? "w-full" : className}>
        {node}
      </Magnetic>
    );
  };

  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorRest } = rest as Omit<LinkButtonProps, keyof SharedButtonProps>;
    const isInternalRoute = href.startsWith("/") && !href.startsWith("//");

    if (isInternalRoute) {
      return wrapMagnetic(
        <Link href={href} className={`${buttonClasses} w-full`} {...anchorRest}>
          {content}
        </Link>,
      );
    }

    return wrapMagnetic(
      <a href={href} className={`${buttonClasses} w-full`} {...anchorRest}>
        {content}
      </a>,
    );
  }

  const buttonRest = rest as Omit<ActionButtonProps, keyof SharedButtonProps>;
  return wrapMagnetic(
    <button type={buttonRest.type ?? "button"} className={buttonClasses} {...buttonRest}>
      {content}
    </button>,
  );
}
