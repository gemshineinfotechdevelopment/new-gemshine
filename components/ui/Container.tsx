import type { ElementType, ReactNode } from "react";

export type ContainerSize = "default" | "narrow" | "wide" | "full";

export interface ContainerProps {
  children: ReactNode;
  size?: ContainerSize;
  as?: ElementType;
  className?: string;
}

const sizeClasses: Record<ContainerSize, string> = {
  default: "max-w-[1440px] px-3.5 min-[375px]:px-4 min-[481px]:px-6 md:px-8 lg:px-10 xl:px-12",
  wide: "max-w-[1440px] px-3.5 min-[375px]:px-4 min-[481px]:px-6 md:px-8 lg:px-10 xl:px-12",
  narrow: "max-w-[960px] px-3.5 min-[375px]:px-4 min-[481px]:px-6 md:px-8",
  full: "w-full px-3.5 min-[375px]:px-4 min-[481px]:px-6 md:px-8 lg:px-10 xl:px-12",
};

/**
 * Global layout container enforcing the 1440px max-width and responsive breakpoint gutters:
 * Mobile (320-767px), Tablet (768-1023px), Desktop (1024px+).
 */
export function Container({
  children,
  size = "default",
  as: Component = "div",
  className = "",
}: ContainerProps) {
  return (
    <Component className={`mx-auto w-full ${sizeClasses[size]} ${className}`}>
      {children}
    </Component>
  );
}
