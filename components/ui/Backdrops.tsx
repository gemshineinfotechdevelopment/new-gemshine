export function SectionDivider({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`section-divider ${className}`} />;
}

export function GridBackdrop({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`grid-bg pointer-events-none absolute inset-0 ${className}`} />;
}

/** Subtle cybersecurity circuit lines and glowing network nodes for enterprise section backdrops. */
export function CircuitBackdrop({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full opacity-[0.20] ${className}`}
      fill="none"
    >
      <defs>
        <linearGradient id="circuit-line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00C8FF" stopOpacity="0" />
          <stop offset="45%" stopColor="#00C8FF" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#1264F5" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke="url(#circuit-line)" strokeWidth="1.2">
        <path d="M-40 120 H220 L280 180 H520 L580 120 H890 L950 180 H1240" />
        <path d="M-40 540 H180 L240 480 H460 L510 530 H820 L900 450 H1240" />
        <path d="M160 -20 V160 L230 230 V420 L160 490 V720" />
        <path d="M1040 -20 V140 L970 210 V460 L1040 530 V720" />
        <path d="M360 180 V310 L420 370 H740 L810 300 V180" />
      </g>
      <g fill="#00C8FF">
        {[
          [220, 120],
          [280, 180],
          [520, 180],
          [890, 120],
          [240, 480],
          [820, 530],
          [900, 450],
          [230, 230],
          [970, 210],
          [420, 370],
          [740, 370],
        ].map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="3" fillOpacity="0.85" />
            <circle cx={cx} cy={cy} r="7" fill="#1264F5" fillOpacity="0.22" />
          </g>
        ))}
      </g>
    </svg>
  );
}
