/**
 * Gemshine Infotech — Global Design System Tokens
 * Inspired by enterprise cybersecurity SaaS architecture.
 */

export const colors = {
  bgPrimary: "#050B18",
  bgSecondary: "#0B1730",
  bgCard: "#101E35",
  bgElevated: "#152642",
  electricBlue: "#1264F5",
  cyberCyan: "#00C8FF",
  textPrimary: "#FFFFFF",
  textSecondary: "#94A3B8",
  borderSubtle: "rgba(255, 255, 255, 0.10)",
  borderStrong: "rgba(0, 200, 255, 0.30)",
} as const;

export const breakpoints = {
  mobile: { min: 320, max: 767 },
  tablet: { min: 768, max: 1023 },
  desktop: { min: 1024 },
  maxContentWidth: 1440,
} as const;

export const mediaQueries = {
  mobile: "(max-width: 767px)",
  tablet: "(min-width: 768px) and (max-width: 1023px)",
  desktop: "(min-width: 1024px)",
  reducedMotion: "(prefers-reduced-motion: reduce)",
  finePointer: "(pointer: fine)",
} as const;

export const radii = {
  sm: "0.5rem", // 8px
  md: "0.75rem", // 12px
  lg: "1rem", // 16px
  xl: "1.25rem", // 20px
  pill: "9999px",
} as const;

export const spacing = {
  headerHeight: 76,
  containerMax: "1440px",
  sectionY: {
    compact: "py-12 md:py-16 lg:py-20",
    default: "py-16 md:py-24 lg:py-28",
    spacious: "py-20 md:py-28 lg:py-36",
  },
} as const;
