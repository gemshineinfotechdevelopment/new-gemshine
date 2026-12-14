"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { MouseEvent } from "react";

export interface QuoteButtonProps {
  href?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
  fullWidth?: boolean;
  compact?: boolean;
  className?: string;
}

/**
 * Primary "Get a Quote" CTA button:
 * - Electric blue (#1264F5) base with subtle blue glow
 * - Smooth 250ms transition to cyan-blue gradient on hover
 * - Arrow icon translates 5px right on hover
 */
export function QuoteButton({
  href = "/#contact",
  onClick,
  fullWidth = false,
  compact = false,
  className = "",
}: QuoteButtonProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-[10px] border border-[#00C8FF]/40 bg-[#1264F5] font-semibold text-white shadow-[0_0_24px_-4px_rgba(18,100,245,0.68),inset_0_1px_0_rgba(255,255,255,0.22)] transition-[box-shadow,border-color,transform] duration-[250ms] ease-out hover:border-[#00C8FF]/80 hover:shadow-[0_0_32px_-2px_rgba(0,200,255,0.58)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#00C8FF] active:scale-[0.98] ${
        compact ? "min-h-10 px-4 text-[13px]" : "min-h-11 px-5 text-sm"
      } ${fullWidth ? "w-full" : "shrink-0 whitespace-nowrap"} ${className}`}
    >
      {/* Layered cyan-blue gradient that fades in cleanly over 250ms */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#00C8FF] via-[#1264F5] to-[#0E53D1] opacity-0 transition-opacity duration-[250ms] ease-out group-hover:opacity-100"
      />
      <span className="relative z-10">Get a Quote</span>
      <ArrowRight
        aria-hidden
        className="relative z-10 h-4 w-4 transition-transform duration-[250ms] ease-out group-hover:translate-x-[5px]"
      />
    </Link>
  );
}
