"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import type { DeviceTier, HologramEntranceState } from "./HologramMaterial";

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

const PAD_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const PAD_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uEmitter;
  uniform float uFull;
  uniform float uReduced;

  varying vec2 vUv;

  void main() {
    float t = uTime * (1.0 - uReduced);
    vec2 p = (vUv - vec2(0.5)) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float ang = atan(p.y, p.x);

    // Subtle holographic digital grid on emitter plane
    vec2 gUv = abs(fract(p * 8.0) - 0.5);
    float grid = (1.0 - smoothstep(0.0, 0.045, min(gUv.x, gUv.y))) * 0.25;

    // Crisp circular holographic projection rings + segmented ticks
    float r1 = exp(-pow((r - 0.26) / 0.012, 2.0));
    float r2 = exp(-pow((r - 0.50) / 0.014, 2.0)) * (0.55 + 0.45 * sin(ang * 12.0 - t * 1.4));
    float r3 = exp(-pow((r - 0.74) / 0.010, 2.0)) * (0.65 + 0.35 * cos(ang * 18.0 + t * 0.9));

    // Soft bright projection emitter core
    float core = exp(-r * r * 11.0);
    float wavePulse = 0.78 + 0.22 * sin(r * 10.0 - t * 2.6);

    float mask = smoothstep(0.92, 0.35, r);
    vec3 cyan = vec3(0.0, 0.90, 1.0);
    vec3 electricBlue = vec3(0.0, 0.75, 1.0);
    vec3 whiteGlow = vec3(0.91, 0.99, 1.0);

    vec3 col = electricBlue * grid * (0.28 + uFull * 0.52);
    col += cyan * (r1 + r2 + r3) * wavePulse * 1.15;
    col += mix(cyan, whiteGlow, core) * core * 0.75;

    float alpha = (core * 0.55 + (r1 * 0.7 + r2 * 0.55 + r3 * 0.42) + grid * 0.22) * mask * uEmitter;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.85));
  }
`;

const BEAM_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalDir;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalDir = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const BEAM_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uEmitter;
  uniform float uReduced;

  varying vec2 vUv;
  varying vec3 vNormalDir;
  varying vec3 vViewDir;

  void main() {
    float t = uTime * (1.0 - uReduced);
    float ndotv = abs(dot(normalize(vNormalDir), normalize(vViewDir)));

    // Soft edge fade (stronger through center, zero hard cone silhouette edge)
    float edgeFade = pow(ndotv, 1.35);

    // Fade upward from emitter pad (vUv.y = 0) up toward floating shield (vUv.y = 1)
    float verticalFade = smoothstep(0.0, 0.14, vUv.y) * pow(1.0 - vUv.y, 1.35);

    // Subtle rising holographic light ribs inside projection cone
    float rays = 0.76 + 0.24 * sin(vUv.x * 37.699 + t * 0.8);
    float risingLines = 0.82 + 0.18 * sin(vUv.y * 28.0 - t * 4.2);

    vec3 cyan = vec3(0.0, 0.90, 1.0);
    vec3 electricBlue = vec3(0.0, 0.75, 1.0);
    vec3 col = mix(electricBlue, cyan, 1.0 - vUv.y);

    float alpha = edgeFade * verticalFade * rays * risingLines * 0.26 * uEmitter;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.35));
  }
`;

const RISING_PARTICLE_VERT = /* glsl */ `
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aRadius;
  attribute float aAngle;
  attribute float aSize;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uEmitter;
  uniform float uReduced;

  varying float vAlpha;

  void main() {
    float t = uTime * (1.0 - uReduced);
    float life = fract(t * aSpeed + aPhase);

    // Particles rise straight out of the projection pad upward into shield volume
    float r = mix(aRadius * 0.45, aRadius * 1.45, life);
    float x = cos(aAngle + t * 0.15) * r;
    float z = sin(aAngle + t * 0.15) * r;
    float y = -1.94 + life * 2.55;

    vec4 mvPos = modelViewMatrix * vec4(x, y, z, 1.0);
    float dist = max(1.0, -mvPos.z);

    gl_PointSize = clamp(aSize * uPixelRatio * (5.2 / dist), 1.2, 16.0);
    vAlpha = sin(life * 3.14159265) * 0.82 * uEmitter;

    gl_Position = projectionMatrix * mvPos;
  }
`;

const RISING_PARTICLE_FRAG = /* glsl */ `
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5)) * 2.0;
    if (d > 1.0) discard;
    float glow = exp(-d * d * 8.0);
    gl_FragColor = vec4(vec3(0.55, 0.96, 1.0) * 1.35, glow * vAlpha);
  }
`;

/**
 * 3D Hologram Projection Stage (pure transparent alpha cutout over Hero background):
 * - Soft circular holographic emitter field below the floating shield
 * - Two independent counter-rotating outer holographic rings around projection base
 * - Volumetric cyan light beam cone projecting upward toward the shield
 * - Rising vertical projection light particles + soft dark-navy atmospheric backdrop
 */
export function HologramProjection({
  tier,
  reduced,
  entranceRef,
}: {
  tier: DeviceTier;
  reduced: boolean;
  entranceRef: RefObject<HologramEntranceState>;
}) {
  const outerRing1Ref = useRef<THREE.Mesh>(null);
  const outerRing2Ref = useRef<THREE.Mesh>(null);
  const outerRing1MatRef = useRef<THREE.MeshBasicMaterial>(null);
  const outerRing2MatRef = useRef<THREE.MeshBasicMaterial>(null);

  const padMatRef = useRef<THREE.ShaderMaterial>(null);
  const beamMatRef = useRef<THREE.ShaderMaterial>(null);
  const risingMatRef = useRef<THREE.ShaderMaterial>(null);

  const risingCount = tier === "desktop" ? 72 : tier === "tablet" ? 42 : 24;

  const { risingGeo, ringGeo1, ringGeo2 } = useMemo(() => {
    const rand = mulberry32(3391);
    const pos = new Float32Array(risingCount * 3);
    const phase = new Float32Array(risingCount);
    const speed = new Float32Array(risingCount);
    const radius = new Float32Array(risingCount);
    const angle = new Float32Array(risingCount);
    const size = new Float32Array(risingCount);

    for (let i = 0; i < risingCount; i++) {
      phase[i] = rand();
      speed[i] = 0.20 + rand() * 0.25;
      radius[i] = 0.28 + rand() * 0.92;
      angle[i] = rand() * Math.PI * 2;
      size[i] = 1.4 + rand() * 2.0;
    }

    const rGeo = new THREE.BufferGeometry();
    rGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    rGeo.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
    rGeo.setAttribute("aSpeed", new THREE.BufferAttribute(speed, 1));
    rGeo.setAttribute("aRadius", new THREE.BufferAttribute(radius, 1));
    rGeo.setAttribute("aAngle", new THREE.BufferAttribute(angle, 1));
    rGeo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));

    const rg1 = new THREE.RingGeometry(1.42, 1.455, 64, 1, 0.2, Math.PI * 1.4);
    const rg2 = new THREE.RingGeometry(1.78, 1.81, 64, 1, 1.8, Math.PI * 1.25);

    return { risingGeo: rGeo, ringGeo1: rg1, ringGeo2: rg2 };
  }, [risingCount]);

  useEffect(() => {
    return () => {
      risingGeo.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
    };
  }, [risingGeo, ringGeo1, ringGeo2]);

  const padUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uEmitter: { value: 1 },
      uFull: { value: 1 },
      uReduced: { value: reduced ? 1 : 0 },
    }),
    [reduced],
  );

  const beamUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uEmitter: { value: 1 },
      uReduced: { value: reduced ? 1 : 0 },
    }),
    [reduced],
  );

  const risingUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1.5 },
      uEmitter: { value: 1 },
      uReduced: { value: reduced ? 1 : 0 },
    }),
    [reduced],
  );

  useFrame(({ clock, gl }, dt) => {
    const safeDt = Math.min(dt, 0.05);
    const t = clock.elapsedTime;
    const dpr = Math.min(gl.getPixelRatio(), 2);
    const emitter = entranceRef.current?.emitter ?? 1;
    const full = entranceRef.current?.full ?? 1;

    if (!reduced) {
      if (outerRing1Ref.current) outerRing1Ref.current.rotation.z += safeDt * 0.26;
      if (outerRing2Ref.current) outerRing2Ref.current.rotation.z -= safeDt * 0.19;
    }

    if (outerRing1MatRef.current) outerRing1MatRef.current.opacity = 0.55 * emitter;
    if (outerRing2MatRef.current) outerRing2MatRef.current.opacity = 0.42 * emitter;

    if (padMatRef.current) {
      padMatRef.current.uniforms.uTime.value = t;
      padMatRef.current.uniforms.uEmitter.value = emitter;
      padMatRef.current.uniforms.uFull.value = full;
      padMatRef.current.uniforms.uReduced.value = reduced ? 1 : 0;
    }
    if (beamMatRef.current) {
      beamMatRef.current.uniforms.uTime.value = t;
      beamMatRef.current.uniforms.uEmitter.value = emitter;
      beamMatRef.current.uniforms.uReduced.value = reduced ? 1 : 0;
    }
    if (risingMatRef.current) {
      risingMatRef.current.uniforms.uTime.value = t;
      risingMatRef.current.uniforms.uPixelRatio.value = dpr;
      risingMatRef.current.uniforms.uEmitter.value = emitter;
      risingMatRef.current.uniforms.uReduced.value = reduced ? 1 : 0;
    }
  });

  return (
    <group>
      {/* Circular holographic projection pad & concentric rings below floating shield */}
      <group position={[0, -1.94, 0]} rotation={[-Math.PI / 2 + 0.08, 0, 0]}>
        <mesh renderOrder={-4}>
          <planeGeometry args={[4.4, 4.4]} />
          <shaderMaterial
            ref={padMatRef}
            vertexShader={PAD_VERT}
            fragmentShader={PAD_FRAG}
            uniforms={padUniforms}
            transparent
            toneMapped={false}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Independent slowly rotating outer holographic rings */}
        <mesh ref={outerRing1Ref} geometry={ringGeo1} position={[0, 0, 0.02]} renderOrder={-3}>
          <meshBasicMaterial
            ref={outerRing1MatRef}
            color="#00E5FF"
            transparent
            opacity={0.55}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>

        <mesh ref={outerRing2Ref} geometry={ringGeo2} position={[0, 0, 0.03]} renderOrder={-3}>
          <meshBasicMaterial
            ref={outerRing2MatRef}
            color="#00BFFF"
            transparent
            opacity={0.42}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Subtle vertical cyan energy cone projecting upward to shield */}
      <mesh position={[0, -0.78, 0]} renderOrder={-2}>
        <cylinderGeometry args={[1.55, 0.42, 2.32, 48, 1, true]} />
        <shaderMaterial
          ref={beamMatRef}
          vertexShader={BEAM_VERT}
          fragmentShader={BEAM_FRAG}
          uniforms={beamUniforms}
          transparent
          toneMapped={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Rising vertical light particles ascending from the projection pad */}
      <points geometry={risingGeo} frustumCulled={false} renderOrder={-1}>
        <shaderMaterial
          ref={risingMatRef}
          vertexShader={RISING_PARTICLE_VERT}
          fragmentShader={RISING_PARTICLE_FRAG}
          uniforms={risingUniforms}
          transparent
          toneMapped={false}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
