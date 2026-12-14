import Image from "next/image";
import { Cpu, MapPin, ShieldCheck } from "lucide-react";
import logoImg from "@/assets/logo.webp";
import { site } from "@/lib/site";

const infraNodes = [
  { cx: 88, cy: 96, r: 4.5 },
  { cx: 392, cy: 96, r: 4.5 },
  { cx: 70, cy: 240, r: 4 },
  { cx: 410, cy: 240, r: 4 },
  { cx: 112, cy: 382, r: 4.5 },
  { cx: 368, cy: 382, r: 4.5 },
  { cx: 240, cy: 56, r: 5 },
  { cx: 240, cy: 424, r: 5 },
] as const;

const dataPaths = [
  "M88 96 L176 164 L240 164",
  "M392 96 L304 164 L240 164",
  "M70 240 H156",
  "M410 240 H324",
  "M112 382 L176 316 L240 316",
  "M368 382 L304 316 L240 316",
  "M240 56 V142",
  "M240 424 V338",
] as const;

/**
 * Architectural digital-network visual housing the authentic GEMSHINE INFOTECH logo
 * surrounded by connected infrastructure paths and telemetry markers.
 */
export function AboutVisual() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#101E35] p-4 shadow-[0_24px_60px_-24px_rgba(5,11,24,0.95)] min-[375px]:p-5 md:p-7">
      {/* Top accent hairline */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#00C8FF]/55 to-transparent"
      />

      {/* Subtle architectural grid inside frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Top Status Strip */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
        <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#00C8FF]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00C8FF] shadow-[0_0_8px_#00C8FF]" />
          Connected Architecture
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0B1730] px-2.5 py-1 text-[11px] font-medium text-[#94A3B8]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#00C8FF]" aria-hidden />
          Security First
        </span>
      </div>

      {/* Central Digital Network + Company Logo */}
      <div className="relative mx-auto my-4 aspect-square w-full max-w-[420px]">
        {/* Radial electric blue core glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-[16%] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(18, 100, 245, 0.28) 0%, rgba(0, 200, 255, 0.12) 48%, transparent 72%)",
          }}
        />

        {/* SVG Infrastructure Network */}
        <svg
          aria-hidden
          viewBox="0 0 480 480"
          className="relative z-10 h-full w-full"
          fill="none"
        >
          <defs>
            <linearGradient id="about-net-line" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00C8FF" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#1264F5" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {/* Outer concentric frame rings */}
          <circle
            cx="240"
            cy="240"
            r="196"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <circle
            cx="240"
            cy="240"
            r="156"
            stroke="rgba(0, 200, 255, 0.16)"
            strokeWidth="1"
          />
          <rect
            x="148"
            y="148"
            width="184"
            height="184"
            rx="24"
            stroke="rgba(255, 255, 255, 0.10)"
            strokeWidth="1"
            fill="#0B1730"
            fillOpacity="0.75"
          />

          {/* Glowing Data Connections */}
          {dataPaths.map((d, i) => (
            <g key={i}>
              <path d={d} stroke="url(#about-net-line)" strokeWidth="1.25" />
              <path
                d={d}
                stroke="#00C8FF"
                strokeWidth="1.5"
                strokeDasharray="6 18"
                strokeLinecap="round"
                style={{ animation: "hero-dash-flow 3.6s linear infinite" }}
              />
            </g>
          ))}

          {/* Connected Infrastructure Nodes */}
          {infraNodes.map((n, i) => (
            <g key={i}>
              <circle cx={n.cx} cy={n.cy} r={n.r * 2.2} fill="#1264F5" fillOpacity="0.18" />
              <circle
                cx={n.cx}
                cy={n.cy}
                r={n.r}
                fill="#050B18"
                stroke="#00C8FF"
                strokeWidth="1.5"
              />
            </g>
          ))}
        </svg>

        {/* Authentic Company Logo Centered in Architectural Core */}
        <div className="pointer-events-none absolute inset-0 z-20 grid place-items-center">
          <div className="relative w-[34%] max-w-[146px]">
            <Image
              src={logoImg}
              alt="GEMSHINE INFOTECH company emblem"
              width={517}
              height={435}
              sizes="(max-width: 767px) 130px, 160px"
              className="h-auto w-full drop-shadow-[0_18px_36px_rgba(18,100,245,0.55)]"
            />
          </div>
        </div>
      </div>

      {/* Bottom Metadata Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#050B18]/85 px-4 py-3 text-xs">
        <span className="inline-flex items-center gap-2 font-display font-semibold text-white">
          <Cpu className="h-4 w-4 text-[#00C8FF]" aria-hidden />
          <span>{site.supportTagline}</span>
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium text-[#94A3B8]">
          <MapPin className="h-3.5 w-3.5 text-[#00C8FF]" aria-hidden />
          <span>
            {site.address.city}, {site.address.region}
          </span>
        </span>
      </div>
    </div>
  );
}
