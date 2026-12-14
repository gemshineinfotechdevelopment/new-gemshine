"use client";

import dynamic from "next/dynamic";
import {
  Component,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { mediaQueries } from "@/lib/design-tokens";
import { canUseWebGL, useMedia, useNear } from "@/lib/hooks";
import {
  ensureGsapPlugins,
  gsap,
  NO_REDUCED_MOTION_QUERY,
  useGSAP,
} from "@/lib/motion/gsap";
import type {
  CyberHologramCanvasProps,
  DeviceTier,
  HologramEntranceState,
} from "./CyberHologramCanvas";

const CyberHologramCanvas = dynamic(() => import("./CyberHologramCanvas"), {
  ssr: false,
});

const subscribeNoop = () => () => {};

class WebGLBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/** Lightweight holographic projection wireframe fallback for SSR, reduced motion, or no WebGL. */
function HologramFallbackSVG({ reduced }: { reduced: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 520 520"
      className="relative z-10 h-full w-full overflow-visible"
      fill="none"
    >
      <defs>
        <linearGradient
          id="holo-fallback-fill"
          x1="260"
          y1="96"
          x2="260"
          y2="416"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.16" />
          <stop offset="50%" stopColor="#071A3A" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#00BFFF" stopOpacity="0.20" />
        </linearGradient>
        <pattern
          id="holo-fallback-scanlines"
          width="8"
          height="6"
          patternUnits="userSpaceOnUse"
        >
          <line x1="0" y1="0" x2="8" y2="0" stroke="#8BF5FF" strokeOpacity="0.14" strokeWidth="1" />
        </pattern>
      </defs>

      {/* Projection emitter rings & cone below floating hologram */}
      <ellipse cx="260" cy="454" rx="125" ry="18" stroke="#00E5FF" strokeOpacity="0.45" strokeWidth="1.25" />
      <ellipse cx="260" cy="454" rx="82" ry="11" stroke="#8BF5FF" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="16 10" />
      <path d="M180 454 L145 305 L375 305 L340 454 Z" fill="#00E5FF" fillOpacity="0.06" />

      <g
        style={
          reduced
            ? undefined
            : {
                animation: "hero-shield-float 4s ease-in-out infinite",
              }
        }
      >
        {/* Outer bright cyan holographic outline */}
        <path
          d="M260 96 C298 110, 344 112, 384 140 C386 190, 380 234, 368 276 C351 332, 308 378, 260 414 C212 378, 169 332, 152 276 C140 234, 134 190, 136 140 C176 112, 222 110, 260 96 Z"
          fill="url(#holo-fallback-fill)"
          stroke="#00E5FF"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M260 96 C298 110, 344 112, 384 140 C386 190, 380 234, 368 276 C351 332, 308 378, 260 414 C212 378, 169 332, 152 276 C140 234, 134 190, 136 140 C176 112, 222 110, 260 96 Z"
          fill="url(#holo-fallback-scanlines)"
        />
        {/* Middle electric blue outline */}
        <path
          d="M260 110 C295 123, 337 125, 372 150 C374 194, 368 233, 357 271 C342 321, 303 363, 260 396 C217 363, 178 321, 163 271 C152 233, 146 194, 148 150 C183 125, 225 123, 260 110 Z"
          stroke="#00BFFF"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Inner thin white-cyan outline */}
        <path
          d="M260 124 C291 135, 329 137, 360 159 C362 198, 357 232, 347 266 C333 310, 298 348, 260 377 C222 348, 187 310, 173 266 C163 232, 158 198, 160 159 C191 137, 229 135, 260 124 Z"
          stroke="#E8FCFF"
          strokeOpacity="0.6"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        {/* Internal digital cybersecurity network */}
        <g stroke="#00E5FF" strokeOpacity="0.55" strokeWidth="1.2">
          <path d="M260 226 L220 190 M260 226 L300 190 M260 226 L260 162 M260 226 L216 266 M260 226 L304 266 M260 226 L260 326 M220 190 L260 162 L300 190 M216 266 L260 326 L304 266" />
        </g>
        <g fill="#E8FCFF">
          <circle cx="260" cy="226" r="4.5" />
          <circle cx="260" cy="162" r="3.2" fill="#8BF5FF" />
          <circle cx="220" cy="190" r="3.2" fill="#8BF5FF" />
          <circle cx="300" cy="190" r="3.2" fill="#8BF5FF" />
          <circle cx="216" cy="266" r="2.8" fill="#00E5FF" />
          <circle cx="304" cy="266" r="2.8" fill="#00E5FF" />
          <circle cx="260" cy="326" r="3.2" fill="#8BF5FF" />
        </g>
      </g>
    </svg>
  );
}

function NearHologramStage({
  tier,
  reduced,
  active,
  pointerRef,
  entranceRef,
  onStageReady,
}: Omit<CyberHologramCanvasProps, "onReady"> & {
  onStageReady: () => void;
}) {
  const [ready, setReady] = useState(false);
  const fallback = <HologramFallbackSVG reduced={reduced} />;

  return (
    <>
      <div
        className={`absolute inset-0 transition-opacity duration-300 ${
          ready ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        {fallback}
      </div>
      <WebGLBoundary fallback={fallback}>
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        >
          <CyberHologramCanvas
            tier={tier}
            reduced={reduced}
            active={active}
            pointerRef={pointerRef}
            entranceRef={entranceRef}
            onReady={() => {
              setReady(true);
              onStageReady();
            }}
          />
        </div>
      </WebGLBoundary>
    </>
  );
}

/**
 * Reusable 3D Holographic Cybersecurity Shield:
 * - Coordinated 2.0s GSAP projection entrance:
 *   0-0.3s emitter -> 0.3-0.7s particle formation -> 0.7-1.1s 3 outlines ->
 *   1.1-1.5s internal network -> 1.5-1.8s scanner -> 1.8-2.0s full stabilization
 * - Desktop-only cursor response (disabled on mobile/tablet/touch)
 * - Lazy-loaded WebGL canvas with transparent hologram SVG fallback & reduced-motion support
 */
export function CyberHologramShield({
  className = "",
}: {
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [nearRef, isNear] = useNear<HTMLDivElement>("120px");

  const webglOk = useSyncExternalStore(subscribeNoop, canUseWebGL, () => false);
  const reduced = useMedia(mediaQueries.reducedMotion);
  const isMobile = useMedia(mediaQueries.mobile);
  const isTablet = useMedia(mediaQueries.tablet);
  const isFinePointer = useMedia(mediaQueries.finePointer);

  const tier: DeviceTier = isMobile ? "mobile" : isTablet ? "tablet" : "desktop";

  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const entranceRef = useRef<HologramEntranceState>({
    emitter: 1,
    forming: 1,
    borders: 1,
    network: 1,
    scanner: 1,
    full: 1,
  });
  const [canvasReady, setCanvasReady] = useState(false);

  // Eagerly begin fetching the WebGL bundle as soon as WebGL support is confirmed
  useEffect(() => {
    if (!webglOk) return;
    void import("./CyberHologramCanvas");
  }, [webglOk]);

  // Synchronize progressive hologram reveal right after the WebGL scene paints its first frame
  // (Avoids fighting Hero.tsx [data-hero-visual] and avoids completing while WebGL is still loading)
  useGSAP(
    () => {
      if (!rootRef.current || !canvasReady) return;
      ensureGsapPlugins();

      const mm = gsap.matchMedia(rootRef);

      mm.add(NO_REDUCED_MOTION_QUERY, () => {
        entranceRef.current.emitter = 0.85;
        entranceRef.current.forming = 0.9;
        entranceRef.current.borders = 0.35;
        entranceRef.current.network = 0.25;
        entranceRef.current.scanner = 0.1;
        entranceRef.current.full = 0.55;

        const tl = gsap.timeline();

        tl.to(entranceRef.current, { emitter: 1, forming: 1, duration: 0.35, ease: "power2.out" }, 0)
          .to(entranceRef.current, { borders: 1, duration: 0.4, ease: "power2.out" }, 0.1)
          .to(entranceRef.current, { network: 1, duration: 0.45, ease: "power2.out" }, 0.25)
          .to(entranceRef.current, { scanner: 1, duration: 0.35, ease: "power2.out" }, 0.45)
          .to(entranceRef.current, { full: 1, duration: 0.3, ease: "power2.out" }, 0.6);
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [canvasReady] },
  );

  // Desktop-only mouse interaction (disabled on mobile & touch devices)
  useEffect(() => {
    if (tier !== "desktop" || !isFinePointer || reduced) {
      pointerRef.current = { x: 0, y: 0 };
      return;
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    };

    const onPointerLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [tier, isFinePointer, reduced]);

  return (
    <div ref={nearRef} className={`relative h-full w-full ${className}`}>
      <div ref={rootRef} className="relative h-full w-full">
        {/* Main 3D Hologram Stage (pure transparent background — floats cleanly like PNG cutout) */}
        <div data-holo-stage className="relative z-10 h-full w-full will-change-transform">
          {webglOk ? (
            <NearHologramStage
              tier={tier}
              reduced={reduced}
              active={isNear}
              pointerRef={pointerRef}
              entranceRef={entranceRef}
              onStageReady={() => setCanvasReady(true)}
            />
          ) : (
            <HologramFallbackSVG reduced={reduced} />
          )}
        </div>
      </div>
    </div>
  );
}
