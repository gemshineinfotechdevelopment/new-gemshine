export type ServiceVisualVariant =
  | "network"
  | "pentest"
  | "vulnerability"
  | "cloud"
  | "audit"
  | "threat";

/**
 * Six distinct, lightweight SVG/CSS abstract visuals for the cybersecurity Bento cards.
 * Avoids repetitive graphics across cards while staying performant and reduced-motion friendly.
 */
export function ServiceCardVisual({ variant }: { variant: ServiceVisualVariant }) {
  switch (variant) {
    case "network":
      return (
        <div className="relative h-36 w-full overflow-hidden rounded-xl border border-white/10 bg-[#050B18]/75 p-3">
          <svg
            aria-hidden
            viewBox="0 0 360 130"
            className="h-full w-full"
            fill="none"
          >
            <defs>
              <linearGradient id="svc-net-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1264F5" stopOpacity="0.25" />
                <stop offset="50%" stopColor="#00C8FF" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#1264F5" stopOpacity="0.25" />
              </linearGradient>
            </defs>
            {/* Segmented network paths */}
            <path
              d="M28 96 L104 42 L188 76 L266 28 L334 84 M104 42 L176 112 L266 28 M28 96 L176 112 L334 84"
              stroke="url(#svc-net-grad)"
              strokeWidth="1.25"
            />
            <path
              d="M28 96 L104 42 L188 76 L266 28 L334 84"
              stroke="#00C8FF"
              strokeWidth="1.5"
              strokeDasharray="6 18"
              strokeLinecap="round"
              style={{ animation: "hero-dash-flow 3.4s linear infinite" }}
            />
            {[
              [28, 96],
              [104, 42],
              [188, 76],
              [266, 28],
              [334, 84],
              [176, 112],
            ].map(([cx, cy], idx) => (
              <g
                key={idx}
                style={{
                  transformOrigin: `${cx}px ${cy}px`,
                  animation: `hero-node-pulse 3.2s ease-in-out ${idx * 0.45}s infinite`,
                }}
              >
                <circle cx={cx} cy={cy} r="10" fill="#1264F5" fillOpacity="0.18" />
                <circle cx={cx} cy={cy} r="4.5" fill="#0B1730" stroke="#00C8FF" strokeWidth="1.5" />
              </g>
            ))}
          </svg>
          <span className="absolute bottom-2.5 right-3 rounded-md border border-white/10 bg-[#0B1730]/90 px-2 py-0.5 font-mono text-[10px] text-[#00C8FF]">
            VLAN &middot; VPN &middot; FIREWALL
          </span>
        </div>
      );

    case "pentest":
      return (
        <div className="relative h-36 w-full overflow-hidden rounded-xl border border-white/10 bg-[#050B18]/75 p-3">
          {/* Technical grid */}
          <div
            aria-hidden
            className="absolute inset-0 opacity-45"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,200,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,255,0.08) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          {/* Animated vertical scanning sweep */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-[#00C8FF]/25 to-transparent"
            style={{ animation: "svc-scan-x 4.2s ease-in-out infinite alternate" }}
          />
          <svg aria-hidden viewBox="0 0 280 120" className="relative z-10 h-full w-full" fill="none">
            <rect x="20" y="20" width="76" height="32" rx="6" fill="#101E35" stroke="rgba(255,255,255,0.14)" />
            <rect x="112" y="20" width="76" height="32" rx="6" fill="#101E35" stroke="#00C8FF" strokeOpacity="0.55" />
            <rect x="204" y="20" width="56" height="32" rx="6" fill="#101E35" stroke="rgba(255,255,255,0.14)" />
            <rect x="20" y="68" width="124" height="32" rx="6" fill="#0B1730" stroke="rgba(255,255,255,0.12)" />
            <rect x="158" y="68" width="102" height="32" rx="6" fill="#101E35" stroke="#1264F5" strokeOpacity="0.55" />
            <circle cx="150" cy="36" r="4" fill="#00C8FF" />
            <circle cx="232" cy="84" r="4" fill="#1264F5" />
            <path d="M32 36 H74 M32 84 H116 M172 84 H216" stroke="rgba(148,163,184,0.45)" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="absolute bottom-2.5 right-3 z-10 rounded-md border border-[#00C8FF]/25 bg-[#0B1730]/90 px-2 py-0.5 font-mono text-[10px] text-[#00C8FF]">
            PORT &amp; SURFACE PROBE
          </span>
        </div>
      );

    case "vulnerability":
      return (
        <div className="relative flex h-32 w-full flex-col justify-center gap-2.5 overflow-hidden rounded-xl border border-white/10 bg-[#050B18]/75 p-4">
          {[
            { label: "CRITICAL", pct: "18%", bar: "w-[22%] bg-[#00C8FF]" },
            { label: "HIGH", pct: "34%", bar: "w-[44%] bg-[#1264F5]" },
            { label: "MEDIUM", pct: "62%", bar: "w-[68%] bg-[#38BDF8]/70" },
          ].map((row) => (
            <div key={row.label} className="space-y-1">
              <div className="flex items-center justify-between font-mono text-[10px] text-[#94A3B8]">
                <span>{row.label}</span>
                <span className="text-white/80">MAPPED</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className={`h-full rounded-full ${row.bar}`} />
              </div>
            </div>
          ))}
        </div>
      );

    case "cloud":
      return (
        <div className="relative h-32 w-full overflow-hidden rounded-xl border border-white/10 bg-[#050B18]/75 p-3">
          <svg aria-hidden viewBox="0 0 260 110" className="h-full w-full" fill="none">
            <path
              d="M84 74 H180 C196 74 206 63 206 50 C206 38 197 28 184 27 C179 14 166 6 150 6 C131 6 116 18 113 35 C109 33 105 32 100 32 C85 32 74 43 74 56 C74 66 78 74 84 74 Z"
              fill="#101E35"
              stroke="#00C8FF"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <path
              d="M140 74 V96 M96 74 L68 96 M184 74 L212 96"
              stroke="#1264F5"
              strokeOpacity="0.6"
              strokeWidth="1.25"
              strokeDasharray="4 4"
            />
            {[
              [68, 96],
              [140, 96],
              [212, 96],
            ].map(([cx, cy], i) => (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r="5"
                fill="#0B1730"
                stroke="#00C8FF"
                strokeWidth="1.5"
              />
            ))}
            <rect x="128" y="34" width="24" height="20" rx="4" fill="#050B18" stroke="#00C8FF" strokeWidth="1.25" />
            <path d="M134 34 V29 C134 25.5 136.5 23 140 23 C143.5 23 146 25.5 146 29 V34" stroke="#00C8FF" strokeWidth="1.25" />
          </svg>
        </div>
      );

    case "audit":
      return (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#050B18]/75 p-3">
          <div
            aria-hidden
            className="absolute h-28 w-28 rounded-full border border-dashed border-[#00C8FF]/25"
            style={{ animation: "hero-ring-spin 24s linear infinite" }}
          />
          <svg aria-hidden viewBox="0 0 120 120" className="relative z-10 h-24 w-24" fill="none">
            <path
              d="M60 16 L96 30 V58 C96 82 80 99 60 108 C40 99 24 82 24 58 V30 L60 16 Z"
              fill="#101E35"
              stroke="#00C8FF"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path
              d="M47 60 L56 69 L75 50"
              stroke="#00C8FF"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case "threat":
      return (
        <div className="relative flex h-full min-h-[150px] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#050B18]/80 p-4 md:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold text-[#00C8FF]">
              <span className="h-2 w-2 rounded-full bg-[#00C8FF] shadow-[0_0_8px_#00C8FF]" />
              MONITORING TELEMETRY
            </span>
            <span className="font-mono text-[10px] text-[#94A3B8]">SPF · DKIM · DMARC</span>
          </div>

          {/* Signal waveform SVG */}
          <svg aria-hidden viewBox="0 0 360 56" className="my-2 h-14 w-full" fill="none">
            <path
              d="M0 36 H54 L72 16 L90 44 L108 26 L126 36 H184 L202 12 L220 46 L238 22 L256 36 H360"
              stroke="#1264F5"
              strokeOpacity="0.4"
              strokeWidth="1.5"
            />
            <path
              d="M0 36 H54 L72 16 L90 44 L108 26 L126 36 H184 L202 12 L220 46 L238 22 L256 36 H360"
              stroke="#00C8FF"
              strokeWidth="1.75"
              strokeDasharray="16 24"
              strokeLinecap="round"
              style={{ animation: "hero-dash-flow 2.8s linear infinite" }}
            />
          </svg>

          <div className="grid grid-cols-1 gap-2 font-mono text-[10px] min-[425px]:grid-cols-3">
            <div className="rounded-md border border-white/10 bg-[#0B1730] px-2.5 py-1.5 text-center text-[#94A3B8]">
              EMAIL GUARD
            </div>
            <div className="rounded-md border border-[#00C8FF]/30 bg-[#101E35] px-2.5 py-1.5 text-center text-[#00C8FF]">
              PHISHING CHECK
            </div>
            <div className="rounded-md border border-white/10 bg-[#0B1730] px-2.5 py-1.5 text-center text-[#94A3B8]">
              ENDPOINT EDR
            </div>
          </div>
        </div>
      );
  }
}
