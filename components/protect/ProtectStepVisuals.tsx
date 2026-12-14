import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Radar,
  ShieldCheck,
} from "lucide-react";

export type ProtectStepKey = "detect" | "analyze" | "protect" | "monitor";

/**
 * Four distinct, Torq-inspired enterprise product visualization panels
 * for Detect, Analyze, Protect, and Monitor.
 */
export function ProtectStepVisual({ step }: { step: ProtectStepKey }) {
  switch (step) {
    case "detect":
      return (
        <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1730] p-5 shadow-[0_24px_60px_-20px_rgba(18,100,245,0.35)] md:p-7">
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg border border-[#00C8FF]/35 bg-[#101E35] text-[#00C8FF]">
                <Radar className="h-4 w-4" aria-hidden />
              </span>
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#00C8FF]">
                  Step 01 &middot; Detect
                </p>
                <p className="text-xs text-[#94A3B8]">Perimeter &amp; Network Probe</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00C8FF]/30 bg-[#050B18] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#00C8FF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00C8FF] shadow-[0_0_8px_#00C8FF]" />
              SCANNING
            </span>
          </div>

          {/* Animated Network Monitoring Topology */}
          <div className="relative my-4 flex-1 overflow-hidden rounded-xl border border-white/10 bg-[#050B18]/90 p-4">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-[#00C8FF]/18 to-transparent"
              style={{ animation: "svc-scan-x 4.5s ease-in-out infinite alternate" }}
            />
            <svg aria-hidden viewBox="0 0 380 190" className="relative z-10 h-full w-full" fill="none">
              <circle cx="190" cy="95" r="76" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 6" />
              <circle cx="190" cy="95" r="46" stroke="#1264F5" strokeOpacity="0.35" />
              <path
                d="M52 46 L142 74 L190 95 L254 58 L330 42 M58 148 L146 118 L190 95 L258 134 L328 146"
                stroke="#1264F5"
                strokeOpacity="0.45"
                strokeWidth="1.25"
              />
              <path
                d="M52 46 L142 74 L190 95 L254 58 L330 42"
                stroke="#00C8FF"
                strokeWidth="1.5"
                strokeDasharray="6 16"
                style={{ animation: "hero-dash-flow 3s linear infinite" }}
              />
              {[
                { cx: 52, cy: 46, alert: false },
                { cx: 330, cy: 42, alert: true },
                { cx: 58, cy: 148, alert: false },
                { cx: 328, cy: 146, alert: false },
                { cx: 190, cy: 95, alert: false },
              ].map((n, i) => (
                <g
                  key={i}
                  style={{
                    transformOrigin: `${n.cx}px ${n.cy}px`,
                    animation: `hero-node-pulse 3s ease-in-out ${i * 0.4}s infinite`,
                  }}
                >
                  <circle
                    cx={n.cx}
                    cy={n.cy}
                    r="11"
                    fill={n.alert ? "#00C8FF" : "#1264F5"}
                    fillOpacity="0.22"
                  />
                  <circle
                    cx={n.cx}
                    cy={n.cy}
                    r="5"
                    fill="#0B1730"
                    stroke={n.alert ? "#FFFFFF" : "#00C8FF"}
                    strokeWidth="1.75"
                  />
                </g>
              ))}
            </svg>
          </div>

          <div className="grid grid-cols-1 gap-2 text-xs min-[375px]:grid-cols-2 min-[375px]:gap-2.5">
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#101E35] px-3 py-2">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#00C8FF]" aria-hidden />
              <span className="truncate font-medium text-white/90">Exposed Port Flagged</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#101E35] px-3 py-2">
              <Activity className="h-3.5 w-3.5 shrink-0 text-[#1264F5]" aria-hidden />
              <span className="truncate font-medium text-white/90">Traffic Anomaly Check</span>
            </div>
          </div>
        </div>
      );

    case "analyze":
      return (
        <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1730] p-5 shadow-[0_24px_60px_-20px_rgba(18,100,245,0.35)] md:p-7">
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#00C8FF]">
                Step 02 &middot; Analyze
              </p>
              <p className="text-xs text-[#94A3B8]">Risk Correlation &amp; Impact Scoring</p>
            </div>
            <span className="rounded-full border border-[#1264F5]/45 bg-[#101E35] px-2.5 py-1 font-mono text-[10px] font-semibold text-white">
              DIAGNOSTICS
            </span>
          </div>

          {/* Threat Analysis Interface */}
          <div className="my-4 space-y-3 rounded-xl border border-white/10 bg-[#050B18]/90 p-4">
            {[
              { label: "Access & Privilege Posture", severity: "HIGH", width: "w-[78%]", color: "bg-[#1264F5]" },
              { label: "Email Auth (SPF / DKIM / DMARC)", severity: "CRITICAL", width: "w-[90%]", color: "bg-[#00C8FF]" },
              { label: "Endpoint Patch Coverage", severity: "MEDIUM", width: "w-[58%]", color: "bg-[#38BDF8]" },
            ].map((item) => (
              <div key={item.label} className="rounded-lg border border-white/10 bg-[#0B1730]/80 p-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-white">{item.label}</span>
                  <span className="font-mono text-[10px] font-bold text-[#00C8FF]">
                    {item.severity}
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div className={`h-full rounded-full ${item.width} ${item.color}`} />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#101E35] px-3.5 py-2.5 text-xs">
            <span className="text-[#94A3B8]">Deliverable Output</span>
            <span className="font-semibold text-[#00C8FF]">Risk-Ranked Action Plan</span>
          </div>
        </div>
      );

    case "protect":
      return (
        <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1730] p-5 shadow-[0_24px_60px_-20px_rgba(0,200,255,0.28)] md:p-7">
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg border border-[#00C8FF]/40 bg-[#101E35] text-[#00C8FF]">
                <ShieldCheck className="h-4 w-4" aria-hidden />
              </span>
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#00C8FF]">
                  Step 03 &middot; Protect
                </p>
                <p className="text-xs text-[#94A3B8]">Hardening &amp; Defense Enforcement</p>
              </div>
            </div>
            <span className="rounded-full border border-[#00C8FF]/35 bg-[#050B18] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#00C8FF]">
              ENFORCED
            </span>
          </div>

          {/* Glowing Shield & Defense Ring */}
          <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#050B18]/90 p-4">
            <div
              aria-hidden
              className="pointer-events-none absolute h-44 w-44 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(18, 100, 245, 0.35), rgba(0, 200, 255, 0.1) 55%, transparent 72%)",
              }}
            />
            <div
              aria-hidden
              className="absolute h-44 w-44 rounded-full border border-dashed border-[#00C8FF]/30"
              style={{ animation: "hero-ring-spin 20s linear infinite" }}
            />
            <div
              aria-hidden
              className="absolute h-32 w-32 rounded-full border border-[#1264F5]/45"
              style={{ animation: "hero-ring-spin-reverse 28s linear infinite" }}
            />

            <svg
              aria-hidden
              viewBox="0 0 140 140"
              className="relative z-10 h-32 w-32"
              style={{ animation: "hero-shield-float 4s ease-in-out infinite" }}
              fill="none"
            >
              <path
                d="M70 14 L118 33 V68 C118 99 98 121 70 132 C42 121 22 99 22 68 V33 L70 14 Z"
                fill="#101E35"
                stroke="#00C8FF"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M70 28 L106 42 V68 C106 91 91 108 70 117 C49 108 34 91 34 68 V42 L70 28 Z"
                fill="#0B1730"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="1"
              />
              <path
                d="M54 71 L65 82 L88 58"
                stroke="#00C8FF"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="grid grid-cols-1 gap-2 text-center font-mono text-[10px] min-[425px]:grid-cols-3">
            {["MFA ACTIVE", "FIREWALL HARDENED", "DMARC LOCKED"].map((tag) => (
              <div
                key={tag}
                className="rounded-lg border border-white/10 bg-[#101E35] px-2 py-2 font-semibold text-white/90"
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
      );

    case "monitor":
      return (
        <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1730] p-5 shadow-[0_24px_60px_-20px_rgba(18,100,245,0.35)] md:p-7">
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#00C8FF]">
                Step 04 &middot; Monitor
              </p>
              <p className="text-xs text-[#94A3B8]">Continuous Visibility &amp; Assessment</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00C8FF]/30 bg-[#050B18] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#00C8FF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00C8FF]" />
              CONTINUOUS
            </span>
          </div>

          {/* Security Monitoring Dashboard */}
          <div className="my-4 space-y-3 rounded-xl border border-white/10 bg-[#050B18]/90 p-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-[#94A3B8]">
              <span>TELEMETRY STREAM</span>
              <span className="text-[#00C8FF]">STEADY POSTURE</span>
            </div>

            <svg aria-hidden viewBox="0 0 340 76" className="h-20 w-full" fill="none">
              <path
                d="M0 50 H48 L64 28 L80 58 L96 36 L112 50 H168 L184 22 L200 60 L216 32 L232 50 H288 L304 30 L320 50 H340"
                stroke="#1264F5"
                strokeOpacity="0.4"
                strokeWidth="1.5"
              />
              <path
                d="M0 50 H48 L64 28 L80 58 L96 36 L112 50 H168 L184 22 L200 60 L216 32 L232 50 H288 L304 30 L320 50 H340"
                stroke="#00C8FF"
                strokeWidth="2"
                strokeDasharray="18 26"
                strokeLinecap="round"
                style={{ animation: "hero-dash-flow 2.8s linear infinite" }}
              />
            </svg>

            <div className="grid grid-cols-1 gap-2 min-[481px]:grid-cols-2 min-[481px]:gap-2.5">
              {[
                { label: "Backup Readiness", status: "Verified" },
                { label: "Patch Schedule", status: "Up to Date" },
                { label: "Access Reviews", status: "Audited" },
                { label: "Phishing Checks", status: "Protected" },
              ].map((tile) => (
                <div
                  key={tile.label}
                  className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#0B1730] px-3 py-2 text-[11px]"
                >
                  <span className="truncate text-[#94A3B8]">{tile.label}</span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-white">
                    <CheckCircle2 className="h-3 w-3 text-[#00C8FF]" aria-hidden />
                    {tile.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#101E35] px-3.5 py-2.5 text-xs">
            <span className="text-[#94A3B8]">Assessment Cycle</span>
            <span className="font-semibold text-[#00C8FF]">Proactive &amp; Ongoing</span>
          </div>
        </div>
      );
  }
}
