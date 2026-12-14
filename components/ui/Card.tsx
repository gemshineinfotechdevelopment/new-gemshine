import type { ElementType, ReactNode } from "react";

export type CardPadding = "none" | "sm" | "md" | "lg";

export interface SurfaceCardProps {
  children: ReactNode;
  as?: ElementType;
  padding?: CardPadding;
  interactive?: boolean;
  accentTop?: boolean;
  className?: string;
}

const paddingClasses: Record<CardPadding, string> = {
  none: "",
  sm: "p-4 md:p-5",
  md: "p-5 md:p-6 lg:p-7",
  lg: "p-6 md:p-8 lg:p-10",
};

/**
 * Primary enterprise card container using the #101E35 surface palette
 * and crisp 1px rgba(255,255,255,0.10) border.
 */
export function SurfaceCard({
  children,
  as: Component = "div",
  padding = "md",
  interactive = false,
  accentTop = false,
  className = "",
}: SurfaceCardProps) {
  return (
    <Component
      className={`surface-card ${interactive ? "surface-card-hover" : ""} ${paddingClasses[padding]} ${className}`}
    >
      {accentTop && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#00C8FF]/55 to-transparent"
        />
      )}
      {children}
    </Component>
  );
}
