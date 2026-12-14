import type { ReactNode } from "react";

export type BadgeTone = "cyan" | "blue" | "neutral";

export interface EyebrowBadgeProps {
  children: ReactNode;
  icon?: ReactNode;
  tone?: BadgeTone;
  dot?: boolean;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  cyan: "border-[#00C8FF]/30 bg-[#0B1730] text-[#00C8FF]",
  blue: "border-[#1264F5]/40 bg-[#101E35] text-[#60A5FA]",
  neutral: "border-white/10 bg-[#101E35] text-[#94A3B8]",
};

export function EyebrowBadge({
  children,
  icon,
  tone = "cyan",
  dot = false,
  className = "",
}: EyebrowBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] ${toneClasses[tone]} ${className}`}
    >
      {dot && (
        <span
          aria-hidden
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00C8FF] shadow-[0_0_8px_#00C8FF]"
        />
      )}
      {icon}
      <span>{children}</span>
    </span>
  );
}
