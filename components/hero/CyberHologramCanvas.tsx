"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef, type ReactNode, type RefObject } from "react";
import * as THREE from "three";
import {
  HologramMaterial,
  type DeviceTier,
  type HologramEntranceState,
} from "./HologramMaterial";
import { HologramNetwork } from "./HologramNetwork";
import { HologramParticles } from "./HologramParticles";
import { HologramProjection } from "./HologramProjection";
import { HologramScanner } from "./HologramScanner";

export type { DeviceTier, HologramEntranceState };

export interface CyberHologramCanvasProps {
  tier: DeviceTier;
  reduced: boolean;
  active?: boolean;
  pointerRef: RefObject<{ x: number; y: number }>;
  entranceRef: RefObject<HologramEntranceState>;
  onReady: () => void;
}

const DEG_TO_RAD = Math.PI / 180;
const BASE_Y_SWAY_RAD = 5 * DEG_TO_RAD; // -5 to +5 degrees
const BASE_X_TILT_RAD = 3 * DEG_TO_RAD; // -3 to +3 degrees
const FRONT_THREE_QUARTER_Y_RAD = -5.5 * DEG_TO_RAD; // predominantly front-facing with clear 3D depth
const FRONT_THREE_QUARTER_X_RAD = 2 * DEG_TO_RAD;
const MAX_POINTER_ROT_RAD = 5.5 * DEG_TO_RAD;

function ReadySignal({ onReady }: { onReady: () => void }) {
  const signaled = useRef(false);
  useFrame(() => {
    if (!signaled.current) {
      signaled.current = true;
      onReady();
    }
  });
  return null;
}

function CameraDepthRig({ reduced }: { reduced: boolean }) {
  useFrame(({ camera, clock }) => {
    if (reduced) {
      camera.position.set(0.4, 0.24, 5.55);
      camera.lookAt(0, -0.18, 0);
      return;
    }
    const t = clock.elapsedTime;
    camera.position.set(
      0.4 + Math.sin(t * 0.25) * 0.045,
      0.24 + Math.cos(t * 0.21) * 0.03,
      5.55,
    );
    camera.lookAt(0, -0.18, 0);
  });

  return null;
}

function FitViewport({
  width,
  scaleMultiplier,
  children,
}: {
  width: number;
  scaleMultiplier: number;
  children: ReactNode;
}) {
  const viewportWidth = useThree((s) => s.viewport.width);
  const fit = Math.min(1, viewportWidth / width) * scaleMultiplier;
  return <group scale={fit}>{children}</group>;
}

/**
 * Floating 3D Holographic Shield Assembly:
 * - Smooth 4s ease-in-out vertical floating (~12px) & subtle scale breathing
 * - Continuous slow rotation (-5..+5 deg Y, -3..+3 deg X) + desktop fine-pointer tracking
 * - Composes HologramMaterial (surface + 3 glowing outlines), HologramNetwork, HologramScanner
 */
function FloatingHologramShield({
  tier,
  reduced,
  pointerEnabled,
  pointerRef,
  entranceRef,
}: {
  tier: DeviceTier;
  reduced: boolean;
  pointerEnabled: boolean;
  pointerRef: RefObject<{ x: number; y: number }>;
  entranceRef: RefObject<HologramEntranceState>;
}) {
  const shieldGroupRef = useRef<THREE.Group>(null);
  const smoothPointer = useRef({ x: 0, y: 0 });
  const scanYRef = useRef(0.5);

  useFrame(({ clock }, dt) => {
    const safeDt = Math.min(dt, 0.05);
    const t = clock.elapsedTime;
    const formVal = entranceRef.current?.forming ?? 1;

    if (!shieldGroupRef.current) return;

    if (reduced) {
      shieldGroupRef.current.position.y = 0.08;
      shieldGroupRef.current.rotation.set(
        FRONT_THREE_QUARTER_X_RAD,
        FRONT_THREE_QUARTER_Y_RAD,
        0,
      );
      shieldGroupRef.current.scale.setScalar(formVal);
      return;
    }

    // Smooth ~12px vertical floating over 4 seconds
    shieldGroupRef.current.position.y = 0.08 + Math.sin((t * Math.PI * 2) / 4.0) * 0.095;

    // Desktop fine-pointer interaction (disabled on mobile/tablet)
    const targetPx = pointerEnabled ? pointerRef.current.x : 0;
    const targetPy = pointerEnabled ? pointerRef.current.y : 0;
    const lerp = 1 - Math.exp(-5.0 * safeDt);
    smoothPointer.current.x += (targetPx - smoothPointer.current.x) * lerp;
    smoothPointer.current.y += (targetPy - smoothPointer.current.y) * lerp;

    shieldGroupRef.current.rotation.y =
      FRONT_THREE_QUARTER_Y_RAD +
      Math.sin(t * 0.45) * BASE_Y_SWAY_RAD +
      smoothPointer.current.x * MAX_POINTER_ROT_RAD;
    shieldGroupRef.current.rotation.x =
      FRONT_THREE_QUARTER_X_RAD +
      Math.sin(t * 0.36 + 0.8) * BASE_X_TILT_RAD -
      smoothPointer.current.y * MAX_POINTER_ROT_RAD;
    shieldGroupRef.current.rotation.z = Math.sin(t * 0.31) * (0.8 * DEG_TO_RAD);

    // Subtle scale variation + formation coalescence expansion
    const breath = 1 + Math.sin(t * 0.82) * 0.012;
    const formScale = 0.85 + formVal * 0.15;
    shieldGroupRef.current.scale.setScalar(breath * formScale);
  });

  return (
    <group
      ref={shieldGroupRef}
      position={[0, 0.08, 0.08]}
      rotation={[FRONT_THREE_QUARTER_X_RAD, FRONT_THREE_QUARTER_Y_RAD, 0]}
    >
      <HologramMaterial
        tier={tier}
        reduced={reduced}
        entranceRef={entranceRef}
        scanYRef={scanYRef}
      />
      <HologramNetwork
        tier={tier}
        reduced={reduced}
        entranceRef={entranceRef}
        scanYRef={scanYRef}
      />
      <HologramScanner
        reduced={reduced}
        entranceRef={entranceRef}
        scanYRef={scanYRef}
      />
    </group>
  );
}

export default function CyberHologramCanvas({
  tier,
  reduced,
  active = true,
  pointerRef,
  entranceRef,
  onReady,
}: CyberHologramCanvasProps) {
  const isMobile = tier === "mobile";
  const isDesktop = tier === "desktop";
  const dpr: [number, number] = isMobile ? [1, 1.15] : tier === "tablet" ? [1, 1.35] : [1, 1.5];
  const scaleMultiplier = isDesktop ? 1 : tier === "tablet" ? 0.92 : 0.85;

  return (
    <Canvas
      camera={{ position: [0.4, 0.24, 5.55], fov: 37 }}
      dpr={dpr}
      frameloop={reduced || !active ? "demand" : "always"}
      shadows={false}
      gl={{
        antialias: !isMobile,
        alpha: true,
        premultipliedAlpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
      style={{ position: "absolute", inset: 0, background: "transparent", pointerEvents: "none" }}
    >
      <CameraDepthRig reduced={reduced} />
      <ReadySignal onReady={onReady} />

      {/* Subtle volumetric holographic illumination */}
      <ambientLight intensity={0.35} color="#8BF5FF" />
      <pointLight position={[0, -1.78, 0.15]} intensity={14} distance={4.5} decay={2} color="#00E5FF" />
      <pointLight position={[0, 0.15, -1.4]} intensity={12} distance={6} decay={2} color="#00BFFF" />

      <FitViewport width={5.25} scaleMultiplier={scaleMultiplier}>
        <HologramProjection tier={tier} reduced={reduced} entranceRef={entranceRef} />
        <HologramParticles
          tier={tier}
          reduced={reduced}
          pointerEnabled={isDesktop && !reduced}
          pointerRef={pointerRef}
          entranceRef={entranceRef}
        />
        <FloatingHologramShield
          tier={tier}
          reduced={reduced}
          pointerEnabled={isDesktop && !reduced}
          pointerRef={pointerRef}
          entranceRef={entranceRef}
        />
      </FitViewport>
    </Canvas>
  );
}
