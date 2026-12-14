import type { ReactNode } from "react";

export type SectionSpacing = "compact" | "default" | "spacious" | "none";
export type SectionSurface = "primary" | "secondary" | "gradient" | "transparent";

export interface SectionProps {
  children: ReactNode;
  id?: string;
  spacing?: SectionSpacing;
  surface?: SectionSurface;
  divider?: boolean;
  className?: string;
  "aria-labelledby"?: string;
}

const spacingClasses: Record<SectionSpacing, string> = {
  none: "",
  compact: "py-12 md:py-16 lg:py-20",
  default: "py-16 md:py-24 lg:py-28",
  spacious: "py-20 md:py-28 lg:py-36",
};

const surfaceClasses: Record<SectionSurface, string> = {
  primary: "bg-[#050B18]",
  secondary: "bg-[#0B1730]",
  gradient: "bg-gradient-to-b from-[#050B18] via-[#0B1730]/55 to-[#050B18]",
  transparent: "bg-transparent",
};

/**
 * Consistent vertical section rhythm and surface wrapper.
 */
export function Section({
  children,
  id,
  spacing = "default",
  surface = "primary",
  divider = true,
  className = "",
  "aria-labelledby": ariaLabelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`relative overflow-hidden scroll-mt-[76px] ${surfaceClasses[surface]} ${spacingClasses[spacing]} ${className}`}
    >
      {divider && <div aria-hidden className="section-divider absolute inset-x-0 top-0" />}
      {children}
    </section>
  );
}
