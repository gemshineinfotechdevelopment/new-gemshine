"use client";

import { Activity, Lock, ShieldCheck } from "lucide-react";
import type { RefObject } from "react";
import { CyberHologramShield } from "./CyberHologramShield";

const statusIndicators = [
  {
    icon: ShieldCheck,
    label: "Threat Shield",
    value: "Active",
    pos: "left-0 top-[14%]",
  },
  {
    icon: Activity,
    label: "Audit Telemetry",
    value: "Zero-Trust",
    pos: "right-0 top-[28%]",
  },
  {
    icon: Lock,
    label: "Infrastructure",
    value: "Hardened",
    pos: "left-[6%] bottom-[10%]",
  },
] as const;

/**
 * Hero right-column visual wrapper:
 * Preserves existing responsive sizing, pointer parallax container, and security status badges
 * while upgrading the centerpiece shield to CyberHologramShield.
 */
export function HeroVisual({
  parallaxRef,
}: {
  parallaxRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={parallaxRef}
      className="relative mx-auto w-full max-w-[290px] will-change-transform min-[375px]:max-w-[340px] min-[481px]:max-w-[400px] sm:max-w-[460px] lg:max-w-[540px]"
    >
      <div className="relative aspect-square w-full">
        <CyberHologramShield />

        {/* Desktop & Tablet Floating Security Status Indicators */}
        {statusIndicators.map(({ icon: Icon, label, value, pos }) => (
          <div
            key={label}
            className={`pointer-events-none absolute z-20 hidden sm:block ${pos}`}
          >
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101E35]/92 px-3.5 py-2.5 shadow-[0_16px_36px_-14px_rgba(5,11,24,0.95)] backdrop-blur-md">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[#00C8FF]/30 bg-[#0B1730] text-[#00C8FF]">
                <Icon className="h-4 w-4" aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#94A3B8]">
                  {label}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 font-display text-xs font-semibold text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00C8FF] shadow-[0_0_8px_#00C8FF]" />
                  <span>{value}</span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Compact Status Row (stacks on 320-374px to avoid label truncation) */}
      <div className="mt-4 grid grid-cols-1 gap-2 min-[375px]:grid-cols-3 sm:hidden">
        {statusIndicators.map(({ label, value }) => (
          <div
            key={label}
            className="rounded-lg border border-white/10 bg-[#101E35] px-2.5 py-2 text-center"
          >
            <p className="truncate text-[9px] font-bold uppercase tracking-[0.08em] text-[#94A3B8]">
              {label}
            </p>
            <p className="mt-0.5 flex items-center justify-center gap-1 text-[11px] font-semibold text-white">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00C8FF]" />
              <span className="truncate">{value}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
