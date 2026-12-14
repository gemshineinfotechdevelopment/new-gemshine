"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, type ReactNode } from "react";
import type * as THREE from "three";
import shieldImg from "@/assets/shield.png";
import { Globe, Network, Particles, Shield, Image3D, DataStreams, Firewall, Floor, Rings, Wave } from "./parts";
import ServiceIcon from "./ServiceIcon";
import type { ServiceKey } from "@/lib/site";

export type SceneProps = { variant: "hero" | "protect" | "cta" | "orbit" | "icon"; icon?: ServiceKey; reduced: boolean; small: boolean; onReady: () => void };

/** Camera drifts gently and follows the mouse for parallax. */
function Rig({ z, strength, still }: { z: number; strength: number; still: boolean }) {
  const mouse = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const on = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: (e.clientY / window.innerHeight) * 2 - 1 };
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, []);
  const intro = useRef(0);
  useFrame(({ camera, clock }, dt) => {
    if (still) { camera.position.set(0, 0, z); camera.lookAt(0, 0, 0); return; }
    intro.current = Math.min(1, intro.current + Math.min(dt, 0.05) / 0.65);
    const ease = 1 - Math.pow(1 - intro.current, 3);
    const t = clock.elapsedTime;
    const k = 1 - Math.pow(0.03, Math.min(dt, 0.05));
    camera.position.x += (mouse.current.x * strength + Math.sin(t * 0.18) * 0.18 - camera.position.x) * k;
    camera.position.y += (-mouse.current.y * strength * 0.7 + Math.cos(t * 0.23) * 0.12 - camera.position.y) * k;
    camera.position.z = z + (1 - ease) * 1.4;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/** Scales a composition so it always fits the canvas width. */
function Fit({ width, children }: { width: number; children: ReactNode }) {
  const vw = useThree((s) => s.viewport.width);
  return <group scale={Math.min(1, vw / width)}>{children}</group>;
}

function Ready({ onReady }: { onReady: () => void }) {
  const done = useRef(false);
  useFrame(() => { if (!done.current) { done.current = true; onReady(); } });
  return null;
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 5, 6]} intensity={2.2} color="#dff6ff" />
      <pointLight position={[-4, -1, 3]} intensity={40} color="#0066ff" />
      <pointLight position={[3, -3, -2]} intensity={30} color="#00e5ff" />
    </>
  );
}

/** Slides Shield from left and Firewall from right toward center as the user scrolls through the section. */
function ProtectStage({ small, reduced }: { small: boolean; reduced: boolean }) {
  const shieldRef = useRef<THREE.Group>(null);
  const firewallRef = useRef<THREE.Group>(null);
  const progress = useRef<number | null>(null);

  useFrame(({ gl }, dt) => {
    let target = 1;
    if (!reduced) {
      const rect = gl.domElement.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const centerY = rect.top + rect.height * 0.5;
      const raw = Math.min(1, Math.max(0, (vh * 1.08 - centerY) / (vh * 0.5)));
      target = 1 - Math.pow(1 - raw, 3);
    }

    if (progress.current === null) progress.current = target;
    else progress.current += (target - progress.current) * Math.min(1, Math.min(dt, 0.05) * 8);

    const p = progress.current;
    const shieldStartX = small ? -4.2 : -6.2;
    const shieldEndX = small ? 0 : -1.45;
    if (shieldRef.current) shieldRef.current.position.x = shieldStartX + (shieldEndX - shieldStartX) * p;
    if (firewallRef.current) firewallRef.current.position.x = 6.2 + (1.55 - 6.2) * p;
  });

  return (
    <Fit width={small ? 3.5 : 7.2}>
      <group ref={shieldRef} position={[reduced ? (small ? 0 : -1.45) : (small ? -4.2 : -6.2), 0.1, 0.8]}>
        <Shield scale={1.18} />
      </group>
      <group ref={firewallRef} position={[reduced ? (small ? 0 : 1.55) : (small ? 0 : 6.2), 0.05, -0.2]} visible={!small}>
        <Firewall />
      </group>
      <spotLight position={[1, 6, 5]} angle={0.5} penumbra={1} intensity={120} color="#8fe9ff" />
    </Fit>
  );
}

export default function Scene({ variant, icon, reduced, small, onReady }: SceneProps) {
  const z = variant === "icon" ? 4.2 : 7;
  return (
    <Canvas
      camera={{ position: [0, 0, z], fov: 42 }}
      dpr={[1, small ? 1.2 : 1.5]}
      frameloop={reduced ? "demand" : "always"}
      shadows={false}
      gl={{ antialias: !small, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <Ready onReady={onReady} />
      <Lights />
      {variant !== "icon" && <Rig z={z} strength={variant === "cta" ? 0.8 : 0.55} still={reduced} />}
      {variant === "hero" && (
        <>
          <Fit width={5.8}>
            <Globe radius={1.65} dots={small ? 850 : 1600} />
            <Network radius={1.67} count={small ? 7 : 12} />
            <Image3D src={shieldImg.src} reduced={reduced} position={[0, -0.02, 2.7]} />
            <Rings radius={2.25} />
          </Fit>
          <Particles count={small ? 150 : 350} spread={14} />
          {!small && <DataStreams count={18} />}
          <Floor />
        </>
      )}
      {variant === "protect" && (
        <>
          <ProtectStage small={small} reduced={reduced} />
          <DataStreams count={small ? 12 : 28} />
          <Particles count={small ? 100 : 220} spread={15} />
          <Floor />
        </>
      )}
      {variant === "orbit" && (<><Fit width={5.4}><Rings radius={2.35} /><Network radius={2.1} count={6} /></Fit><Particles count={120} spread={8} /></>)}
      {variant === "cta" && <Wave cols={small ? 44 : 76} rows={small ? 20 : 28} />}
      {variant === "icon" && icon && <ServiceIcon kind={icon} reduced={reduced} />}
    </Canvas>
  );
}
