"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import {
  createHoloShieldShape,
  type DeviceTier,
  type HologramEntranceState,
} from "./HologramMaterial";

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const HOLO_PARTICLE_VERT = /* glsl */ `
  attribute vec3 aTargetPos;
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aMode; // 0 = upward float, 1 = inward drift, 2 = outward drift

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uForming;
  uniform float uEmitter;
  uniform vec2 uPointer;
  uniform float uReduced;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float t = uTime * (1.0 - uReduced);

    // 0.3-0.7s entrance: hologram particles coalesce inward from scattered positions into orbit
    vec3 base = mix(position, aTargetPos, smoothstep(0.0, 1.0, uForming));
    float modeFade = 1.0;

    if (uReduced < 0.5) {
      if (aMode < 0.5) {
        // Float slowly upward around shield
        float cycle = fract(t * aSpeed * 0.14 + aPhase * 0.15915);
        base.y += (cycle - 0.5) * 1.15;
        base.x += sin(t * 0.7 + aPhase) * 0.06;
        modeFade = sin(cycle * 3.14159265);
      } else if (aMode < 1.5) {
        // Drift gently inward toward shield silhouette
        float cycle = fract(t * aSpeed * 0.12 + aPhase * 0.15915);
        vec2 dir = normalize(base.xy + vec2(0.0001));
        base.xy -= dir * (cycle * 0.42);
        base.z += cos(t * 0.6 + aPhase) * 0.05;
        modeFade = sin(cycle * 3.14159265);
      } else {
        // Drift slowly outward from outer edges & fade cleanly
        float cycle = fract(t * aSpeed * 0.11 + aPhase * 0.15915);
        vec2 dir = normalize(base.xy + vec2(0.0001));
        base.xy += dir * (cycle * 0.56);
        base.z += sin(t * 0.5 + aPhase) * 0.06;
        modeFade = sin(cycle * 3.14159265) * (1.0 - cycle * 0.35);
      }
    }

    // Subtle desktop cursor parallax / attraction reaction
    float depthInfluence = clamp(0.65 + base.z * 0.25, 0.25, 1.15);
    base.x += uPointer.x * 0.14 * depthInfluence;
    base.y -= uPointer.y * 0.10 * depthInfluence;

    vec4 mvPos = modelViewMatrix * vec4(base, 1.0);
    float dist = max(1.0, -mvPos.z);

    float twinkle = 0.62 + 0.38 * sin(t * 2.2 + aPhase * 3.0);
    float vis = max(uEmitter * 0.45, uForming);

    gl_PointSize = clamp(aSize * uPixelRatio * (5.4 / dist), 1.2, 20.0);
    vColor = aColor;
    vAlpha = clamp(twinkle * modeFade * 0.85 * vis, 0.0, 1.0);

    gl_Position = projectionMatrix * mvPos;
  }
`;

const HOLO_PARTICLE_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5)) * 2.0;
    if (d > 1.0) discard;
    float core = exp(-d * d * 12.0);
    float halo = exp(-d * d * 3.8) * 0.48;
    vec3 col = mix(vColor, vec3(0.91, 0.99, 1.0), core * 0.55);
    gl_FragColor = vec4(col, (core + halo) * vAlpha);
  }
`;

/**
 * Floating Holographic Cyan Particles & Blue Digital Dust:
 * - Upward floating, inward coalescing, and outward fading edge motes
 * - Participates in 0.3-0.7s shield formation entrance
 * - Subtle desktop cursor response (disabled on mobile/touch)
 */
export function HologramParticles({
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
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const smoothPointer = useRef({ x: 0, y: 0 });

  const totalCount = tier === "desktop" ? 320 : tier === "tablet" ? 175 : 88;

  const geometry = useMemo(() => {
    const rand = mulberry32(9021);
    const edgePts = createHoloShieldShape(1.03).getSpacedPoints(160);

    const startPos = new Float32Array(totalCount * 3);
    const targetPos = new Float32Array(totalCount * 3);
    const colors = new Float32Array(totalCount * 3);
    const sizes = new Float32Array(totalCount);
    const phases = new Float32Array(totalCount);
    const speeds = new Float32Array(totalCount);
    const modes = new Float32Array(totalCount);

    const palette = [
      new THREE.Color("#00E5FF"),
      new THREE.Color("#00BFFF"),
      new THREE.Color("#8BF5FF"),
      new THREE.Color("#E8FCFF"),
    ];

    for (let i = 0; i < totalCount; i++) {
      const modeRoll = rand();
      const mode = modeRoll < 0.42 ? 0 : modeRoll < 0.72 ? 1 : 2;
      modes[i] = mode;

      // Scattered origin (for 0.3-0.7s coalescence animation)
      const scatterAngle = rand() * Math.PI * 2;
      const scatterR = 1.6 + rand() * 2.2;
      startPos[i * 3] = Math.cos(scatterAngle) * scatterR;
      startPos[i * 3 + 1] = (rand() - 0.5) * 3.8;
      startPos[i * 3 + 2] = (rand() - 0.5) * 1.6;

      // Target orbit around shield / edges / distant ambient dust
      const isEdge = i < totalCount * 0.48;
      let tx = 0;
      let ty = 0;
      let tz = 0;

      if (isEdge) {
        const pt = edgePts[Math.floor(rand() * edgePts.length)];
        const expand = 0.96 + rand() * 0.32;
        tx = pt.x * expand + (rand() - 0.5) * 0.14;
        ty = pt.y * expand + (rand() - 0.5) * 0.14;
        tz = (rand() - 0.5) * 0.55;
      } else {
        const a = rand() * Math.PI * 2;
        const r = 1.32 + rand() * 0.72;
        tx = Math.cos(a) * r;
        ty = Math.sin(a) * r * 0.92;
        tz = -0.30 - rand() * 0.85;
      }

      targetPos[i * 3] = tx;
      targetPos[i * 3 + 1] = ty;
      targetPos[i * 3 + 2] = tz;

      const c =
        isEdge && rand() < 0.25
          ? palette[3]
          : palette[Math.floor(rand() * 3)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      sizes[i] = isEdge && rand() < 0.22 ? 2.6 + rand() * 1.8 : 1.1 + rand() * 1.9;
      phases[i] = rand() * Math.PI * 2;
      speeds[i] = 0.65 + rand() * 0.95;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(startPos, 3));
    geo.setAttribute("aTargetPos", new THREE.BufferAttribute(targetPos, 3));
    geo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    geo.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));
    geo.setAttribute("aMode", new THREE.BufferAttribute(modes, 1));
    return geo;
  }, [totalCount]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1.5 },
      uForming: { value: 1 },
      uEmitter: { value: 1 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uReduced: { value: reduced ? 1 : 0 },
    }),
    [reduced],
  );

  useFrame(({ clock, gl }, dt) => {
    const safeDt = Math.min(dt, 0.05);
    const t = clock.elapsedTime;
    const dpr = Math.min(gl.getPixelRatio(), 2);

    const targetX = pointerEnabled && !reduced ? pointerRef.current.x : 0;
    const targetY = pointerEnabled && !reduced ? pointerRef.current.y : 0;
    const lerp = 1 - Math.exp(-4.5 * safeDt);
    smoothPointer.current.x += (targetX - smoothPointer.current.x) * lerp;
    smoothPointer.current.y += (targetY - smoothPointer.current.y) * lerp;

    if (matRef.current) {
      matRef.current.uniforms.uTime.value = t;
      matRef.current.uniforms.uPixelRatio.value = dpr;
      matRef.current.uniforms.uForming.value = entranceRef.current?.forming ?? 1;
      matRef.current.uniforms.uEmitter.value = entranceRef.current?.emitter ?? 1;
      matRef.current.uniforms.uPointer.value.set(
        smoothPointer.current.x,
        smoothPointer.current.y,
      );
      matRef.current.uniforms.uReduced.value = reduced ? 1 : 0;
    }
  });

  return (
    <points geometry={geometry} frustumCulled={false} renderOrder={8}>
      <shaderMaterial
        ref={matRef}
        vertexShader={HOLO_PARTICLE_VERT}
        fragmentShader={HOLO_PARTICLE_FRAG}
        uniforms={uniforms}
        transparent
        toneMapped={false}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
