"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";

export type DeviceTier = "desktop" | "tablet" | "mobile";

export interface HologramEntranceState {
  emitter: number;
  forming: number;
  borders: number;
  network: number;
  scanner: number;
  full: number;
}

/**
 * Symmetrical futuristic holographic shield silhouette:
 * - Wide upper shoulders with smooth curved upper edges & crown peak
 * - Curved tapering flanks down to a sharp bottom point
 */
export function createHoloShieldShape(scale: number): THREE.Shape {
  const s = scale;
  const shape = new THREE.Shape();

  shape.moveTo(0, 1.56 * s);
  shape.bezierCurveTo(0.38 * s, 1.44 * s, 0.88 * s, 1.41 * s, 1.26 * s, 1.14 * s);
  shape.bezierCurveTo(1.27 * s, 0.66 * s, 1.22 * s, 0.26 * s, 1.11 * s, -0.15 * s);
  shape.bezierCurveTo(0.93 * s, -0.73 * s, 0.49 * s, -1.20 * s, 0, -1.58 * s);
  shape.bezierCurveTo(-0.49 * s, -1.20 * s, -0.93 * s, -0.73 * s, -1.11 * s, -0.15 * s);
  shape.bezierCurveTo(-1.22 * s, 0.26 * s, -1.27 * s, 0.66 * s, -1.26 * s, 1.14 * s);
  shape.bezierCurveTo(-0.88 * s, 1.41 * s, -0.38 * s, 1.44 * s, 0, 1.56 * s);

  return shape;
}

const shieldBoundaryCache = new Map<number, { x: number; y: number }[]>();
const radiiCache = new Map<number, { angles: number[]; radii: number[] }>();

/** Exact ray-cast containment test keeping internal network elements strictly within the shield. */
export function isInsideHoloShield(x: number, y: number, scale = 0.78): boolean {
  const key = Math.round(scale * 1000);
  let pts = shieldBoundaryCache.get(key);
  if (!pts) {
    pts = createHoloShieldShape(scale)
      .getPoints(56)
      .map((p) => ({ x: p.x, y: p.y }));
    shieldBoundaryCache.set(key, pts);
  }
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i].x;
    const yi = pts[i].y;
    const xj = pts[j].x;
    const yj = pts[j].y;

    const intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

/** Pre-sampled boundary point table + exact ray-segment intersection R(theta). */
function getShieldAnglesAndRadii(angularCount: number) {
  const cached = radiiCache.get(angularCount);
  if (cached) return cached;

  const pts = createHoloShieldShape(1.0).getSpacedPoints(160);
  const keyAngles = [
    -Math.PI / 2,
    Math.PI / 2,
    Math.atan2(1.14, 1.26),
    Math.atan2(1.14, -1.26),
  ];
  const angleSet = new Set<number>(keyAngles.map((a) => Number(a.toFixed(6))));
  for (let i = 0; i < angularCount; i++) {
    angleSet.add(Number((-Math.PI + (i / angularCount) * Math.PI * 2).toFixed(6)));
  }
  const angles = Array.from(angleSet).sort((a, b) => a - b);

  const radii = angles.map((theta) => {
    const dx = Math.cos(theta);
    const dy = Math.sin(theta);
    let bestT = 1.0;
    let found = false;

    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const ex = b.x - a.x;
      const ey = b.y - a.y;
      const det = ex * dy - ey * dx;
      if (Math.abs(det) < 1e-9) continue;

      const t = (ex * a.y - ey * a.x) / det;
      const s = (dx * a.y - dy * a.x) / det;
      if (t > 0 && s >= -1e-4 && s <= 1 + 1e-4 && (!found || t < bestT)) {
        bestT = t;
        found = true;
      }
    }
    return bestT;
  });

  const result = { angles, radii };
  radiiCache.set(angularCount, result);
  return result;
}

/** Double-curved 3D holographic shield dome mesh (transparent front & rear depth shells). */
export function createCurvedHoloSurfaceGeometry({
  maxRFrac,
  radialSteps = 22,
  angularSteps = 120,
  zAt,
}: {
  maxRFrac: number;
  radialSteps?: number;
  angularSteps?: number;
  zAt: (rFrac: number, x: number, y: number) => number;
}): THREE.BufferGeometry {
  const { angles, radii } = getShieldAnglesAndRadii(angularSteps);
  const segCount = angles.length;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  positions.push(0, 0, zAt(0, 0, 0));
  uvs.push(0.5, 0.5);

  for (let r = 1; r <= radialSteps; r++) {
    const frac = (r / radialSteps) * maxRFrac;
    for (let j = 0; j < segCount; j++) {
      const a = angles[j];
      const rad = radii[j] * frac;
      const x = Math.cos(a) * rad;
      const y = Math.sin(a) * rad;
      positions.push(x, y, zAt(frac, x, y));
      uvs.push(x / 2.6 + 0.5, y / 3.2 + 0.5);
    }
  }

  for (let j = 0; j < segCount; j++) {
    const nextJ = (j + 1) % segCount;
    indices.push(0, 1 + j, 1 + nextJ);
  }

  for (let r = 1; r < radialSteps; r++) {
    const row = 1 + (r - 1) * segCount;
    const nextRow = 1 + r * segCount;
    for (let j = 0; j < segCount; j++) {
      const nextJ = (j + 1) % segCount;
      const a = row + j;
      const b = row + nextJ;
      const c = nextRow + j;
      const d = nextRow + nextJ;
      indices.push(a, c, d, a, d, b);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Slightly beveled thin holographic rim ribbon connecting edge depth layers. */
function createBeveledHoloEdgeRibbon(
  rOuter: number,
  rInner: number,
  zFront: number,
  zBack: number,
  angularSteps = 128,
): THREE.BufferGeometry {
  const { angles, radii } = getShieldAnglesAndRadii(angularSteps);
  const segCount = angles.length;
  const ringProfile: [number, number][] = [
    [rOuter, zBack],
    [rOuter * 1.006, (zFront + zBack) * 0.5],
    [rOuter, zFront],
    [rInner, zFront + 0.015],
  ];

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let p = 0; p < ringProfile.length; p++) {
    const [rFrac, zBase] = ringProfile[p];
    for (let j = 0; j < segCount; j++) {
      const a = angles[j];
      const rad = radii[j] * rFrac;
      const x = Math.cos(a) * rad;
      const y = Math.sin(a) * rad;
      const arch = (1 - Math.min(1, (x * x) / 2.2 + (y * y) / 3.8)) * 0.08;
      positions.push(x, y, zBase + arch);
      uvs.push(j / segCount, p / (ringProfile.length - 1));
    }
  }

  for (let p = 0; p < ringProfile.length - 1; p++) {
    const row = p * segCount;
    const nextRow = (p + 1) * segCount;
    for (let j = 0; j < segCount; j++) {
      const nextJ = (j + 1) % segCount;
      const a = row + j;
      const b = row + nextJ;
      const c = nextRow + j;
      const d = nextRow + nextJ;
      indices.push(a, c, d, a, d, b);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** 3D outline contour with normalized perimeter loop & height attributes for holographic shaders. */
function buildHoloOutlineSegments(scale: number, zBase: number) {
  const pts = createHoloShieldShape(scale).getPoints(120);
  const verts: number[] = [];
  const loops: number[] = [];
  const normY: number[] = [];

  const archZ = (x: number, y: number) =>
    zBase + (1 - Math.min(1, (x * x) / 2.2 + (y * y) / 3.8)) * 0.085;

  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    verts.push(a.x, a.y, archZ(a.x, a.y), b.x, b.y, archZ(b.x, b.y));
    loops.push(i / pts.length, (i + 1) / pts.length);
    normY.push(a.y, b.y);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute("aLoop", new THREE.Float32BufferAttribute(loops, 1));
  geo.setAttribute("aPosY", new THREE.Float32BufferAttribute(normY, 1));
  return geo;
}

const HOLO_SURFACE_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uReduced;

  varying vec3 vNormalDir;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  varying float vGlitch;

  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }

  void main() {
    float t = uTime * (1.0 - uReduced);
    vec3 pos = position;

    // Subtle periodic digital hologram distortion wave
    float sliceBand = sin(pos.y * 14.0 - t * 4.5);
    float glitchBurst = pow(max(0.0, sin(t * 1.4)), 14.0) * step(0.65, hash11(floor(pos.y * 18.0 + t * 8.0)));
    float distort = (sliceBand * 0.0022 + glitchBurst * 0.014) * (1.0 - uReduced);
    pos.x += distort;

    vLocalPos = pos;
    vGlitch = glitchBurst;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vNormalDir = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const HOLO_SURFACE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uForming;
  uniform float uScanY;
  uniform float uScannerActive;
  uniform float uLayerBoost;
  uniform float uReduced;

  varying vec3 vNormalDir;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  varying float vGlitch;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.5);
    return fract(p.x * p.y);
  }

  void main() {
    float t = uTime * (1.0 - uReduced);
    float ndotv = clamp(abs(dot(normalize(vNormalDir), normalize(vViewDir))), 0.0, 1.0);

    // Holographic Fresnel edge luminescence
    float fresnel = pow(1.0 - ndotv, 2.0);

    // Animated fine horizontal holographic scanlines
    float scanlines = 0.72 + 0.28 * sin(vLocalPos.y * 92.0 - t * 9.5);
    float macroScan = 0.86 + 0.14 * sin(vLocalPos.y * 16.0 + t * 2.4);

    // Subtle animated digital noise grain
    float noise = hash21(floor(vLocalPos.xy * 42.0) + floor(t * 16.0)) * 0.14;

    // Internal volumetric light scattering toward center + bottom projection apex
    float radial = length(vLocalPos.xy * vec2(0.85, 0.7));
    float scatter = exp(-radial * radial * 1.45) * 0.22;
    float tipScatter = smoothstep(-0.3, -1.45, vLocalPos.y) * 0.28;

    // Illumination surge where active scanning beam passes
    float distScan = abs(vLocalPos.y - uScanY);
    float scanFlash = exp(-distScan * distScan * 48.0) * 0.55 * uScannerActive;

    // Materialize smoothly from bottom/center during 0.3-0.7s forming phase
    float revealEdge = smoothstep(uForming * 1.35 - 0.35, uForming * 1.35 + 0.05, (vLocalPos.y + 1.65) / 3.25 * 0.55 + radial * 0.35);
    float formMask = mix(1.0, 1.0 - revealEdge * 0.85, 1.0 - uForming) * uForming;

    // Hologram subtle carrier flicker
    float flicker = 0.94 + 0.06 * sin(t * 23.0 + vLocalPos.y * 4.0) * (1.0 - uReduced);

    vec3 darkBlue = vec3(0.027, 0.102, 0.227);  // #071A3A
    vec3 electricBlue = vec3(0.0, 0.75, 1.0);   // #00BFFF
    vec3 brightCyan = vec3(0.0, 0.90, 1.0);     // #00E5FF
    vec3 whiteGlow = vec3(0.91, 0.99, 1.0);     // #E8FCFF

    vec3 col = mix(darkBlue, electricBlue, fresnel * 0.85 + scatter);
    col += brightCyan * (fresnel * 0.6 + tipScatter + noise);
    col += whiteGlow * (scanFlash + vGlitch * 0.65);

    float baseAlpha = (0.08 + fresnel * 0.44 + scatter * 0.45 + tipScatter * 0.35 + noise * 0.5 + scanFlash * 0.45 + vGlitch * 0.25);
    float alpha = baseAlpha * scanlines * macroScan * flicker * uLayerBoost * formMask;

    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.66));
  }
`;

const HOLO_OUTLINE_VERT = /* glsl */ `
  attribute float aLoop;
  attribute float aPosY;

  varying float vLoop;
  varying float vPosY;

  void main() {
    vLoop = aLoop;
    vPosY = aPosY;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const HOLO_OUTLINE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uReveal;
  uniform float uScanY;
  uniform float uScannerActive;
  uniform float uSpeed;
  uniform float uPhaseOffset;
  uniform float uBaseAlpha;
  uniform vec3 uColor;
  uniform float uReduced;

  varying float vLoop;
  varying float vPosY;

  float pulseArc(float p, float center, float width) {
    float d = abs(p - center);
    d = min(d, 1.0 - d);
    return exp(-pow(d / width, 2.0));
  }

  void main() {
    float t = uTime * (1.0 - uReduced);

    // Travelling pulses along the holographic perimeter
    float p1 = pulseArc(vLoop, fract(t * uSpeed + uPhaseOffset), 0.06);
    float p2 = pulseArc(vLoop, fract(t * uSpeed + uPhaseOffset + 0.50), 0.045);
    float pulse = clamp(p1 + p2 * 0.85, 0.0, 1.0);

    // Progressive perimeter trace illumination during entrance (0.7-1.1s)
    float traceMask = smoothstep(vLoop - 0.14, vLoop + 0.02, uReveal * 1.15);

    // Subtle holographic border flicker + active vertical scanner highlight
    float flicker = 0.90 + 0.10 * sin(t * 19.0 + vLoop * 18.0) * (1.0 - uReduced);
    float scanHit = exp(-pow(vPosY - uScanY, 2.0) * 32.0) * 0.7 * uScannerActive;
    float occasionalFlare = pow(max(0.0, sin(t * 0.9 + uPhaseOffset * 6.0)), 8.0) * 0.45;

    vec3 whiteGlow = vec3(0.91, 0.99, 1.0);
    vec3 col = mix(uColor, whiteGlow, pulse * 0.72 + scanHit * 0.65)
             * (1.05 + pulse * 0.95 + scanHit + occasionalFlare);

    float alpha = (uBaseAlpha + pulse * 0.62 + scanHit * 0.55) * flicker * traceMask * uReveal;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;

function createSurfaceUniforms(boost: number, reduced: boolean) {
  return {
    uTime: { value: 0 },
    uForming: { value: 1 },
    uScanY: { value: 0 },
    uScannerActive: { value: 1 },
    uLayerBoost: { value: boost },
    uReduced: { value: reduced ? 1 : 0 },
  };
}

/**
 * Multi-layered Holographic Shield Projection Material & 3 Separate Illuminated Outlines:
 * - Semi-transparent curved hologram front & back depth layers with scanlines, Fresnel, distortion & scattering
 * - Subtle transparent cyan wireframe lattice
 * - Three progressive glowing holographic borders (Outer Bright Cyan, Middle Electric Blue, Inner White-Cyan)
 */
export function HologramMaterial({
  tier,
  reduced,
  entranceRef,
  scanYRef,
}: {
  tier: DeviceTier;
  reduced: boolean;
  entranceRef: RefObject<HologramEntranceState>;
  scanYRef: RefObject<number>;
}) {
  const frontMatRef = useRef<THREE.ShaderMaterial>(null);
  const backMatRef = useRef<THREE.ShaderMaterial>(null);
  const bevelMatRef = useRef<THREE.ShaderMaterial>(null);
  const wireframeMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const outerLineMatRef = useRef<THREE.ShaderMaterial>(null);
  const middleLineMatRef = useRef<THREE.ShaderMaterial>(null);
  const innerLineMatRef = useRef<THREE.ShaderMaterial>(null);

  const geometries = useMemo(() => {
    const frontDomeGeo = createCurvedHoloSurfaceGeometry({
      maxRFrac: 0.985,
      radialSteps: tier === "mobile" ? 14 : 22,
      angularSteps: tier === "mobile" ? 72 : 120,
      zAt: (rFrac) => 0.04 + (1 - rFrac * rFrac) * 0.135,
    });

    const backDomeGeo = createCurvedHoloSurfaceGeometry({
      maxRFrac: 0.975,
      radialSteps: tier === "mobile" ? 10 : 16,
      angularSteps: tier === "mobile" ? 64 : 96,
      zAt: (rFrac) => -0.10 - (1 - rFrac * rFrac) * 0.045,
    });

    const wireMeshGeo = createCurvedHoloSurfaceGeometry({
      maxRFrac: 0.91,
      radialSteps: 9,
      angularSteps: 28,
      zAt: (rFrac) => 0.015 + (1 - rFrac * rFrac) * 0.11,
    });

    const bevelRibbonGeo = createBeveledHoloEdgeRibbon(1.01, 0.945, 0.055, -0.075, 112);

    const outerOutlineGeo = buildHoloOutlineSegments(1.032, 0.072);
    const middleOutlineGeo = buildHoloOutlineSegments(0.962, 0.062);
    const innerOutlineGeo = buildHoloOutlineSegments(0.882, 0.048);

    return {
      frontDomeGeo,
      backDomeGeo,
      wireMeshGeo,
      bevelRibbonGeo,
      outerOutlineGeo,
      middleOutlineGeo,
      innerOutlineGeo,
    };
  }, [tier]);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [geometries]);

  const frontUniforms = useMemo(() => createSurfaceUniforms(1.0, reduced), [reduced]);
  const backUniforms = useMemo(() => createSurfaceUniforms(0.62, reduced), [reduced]);
  const bevelUniforms = useMemo(() => createSurfaceUniforms(1.18, reduced), [reduced]);

  const outerLineUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uReveal: { value: 1 },
      uScanY: { value: 0 },
      uScannerActive: { value: 1 },
      uSpeed: { value: 0.24 },
      uPhaseOffset: { value: 0.0 },
      uBaseAlpha: { value: 0.62 },
      uColor: { value: new THREE.Color("#00E5FF") },
      uReduced: { value: reduced ? 1 : 0 },
    }),
    [reduced],
  );

  const middleLineUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uReveal: { value: 1 },
      uScanY: { value: 0 },
      uScannerActive: { value: 1 },
      uSpeed: { value: -0.18 },
      uPhaseOffset: { value: 0.35 },
      uBaseAlpha: { value: 0.48 },
      uColor: { value: new THREE.Color("#00BFFF") },
      uReduced: { value: reduced ? 1 : 0 },
    }),
    [reduced],
  );

  const innerLineUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uReveal: { value: 1 },
      uScanY: { value: 0 },
      uScannerActive: { value: 1 },
      uSpeed: { value: 0.31 },
      uPhaseOffset: { value: 0.65 },
      uBaseAlpha: { value: 0.54 },
      uColor: { value: new THREE.Color("#8BF5FF") },
      uReduced: { value: reduced ? 1 : 0 },
    }),
    [reduced],
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const forming = entranceRef.current?.forming ?? 1;
    const borders = entranceRef.current?.borders ?? 1;
    const scannerActive = entranceRef.current?.scanner ?? 1;
    const scanY = scanYRef.current ?? 0;

    const updateSurf = (mat: THREE.ShaderMaterial | null) => {
      if (!mat) return;
      mat.uniforms.uTime.value = t;
      mat.uniforms.uForming.value = forming;
      mat.uniforms.uScanY.value = scanY;
      mat.uniforms.uScannerActive.value = scannerActive;
      mat.uniforms.uReduced.value = reduced ? 1 : 0;
    };

    updateSurf(frontMatRef.current);
    updateSurf(backMatRef.current);
    updateSurf(bevelMatRef.current);

    if (wireframeMatRef.current) {
      wireframeMatRef.current.opacity = 0.14 * forming;
    }

    const updateBorder = (mat: THREE.ShaderMaterial | null) => {
      if (!mat) return;
      mat.uniforms.uTime.value = t;
      mat.uniforms.uReveal.value = borders;
      mat.uniforms.uScanY.value = scanY;
      mat.uniforms.uScannerActive.value = scannerActive;
      mat.uniforms.uReduced.value = reduced ? 1 : 0;
    };

    updateBorder(outerLineMatRef.current);
    updateBorder(middleLineMatRef.current);
    updateBorder(innerLineMatRef.current);
  });

  return (
    <group>
      {/* 1. Rear semi-transparent holographic depth shell */}
      <mesh geometry={geometries.backDomeGeo} renderOrder={2}>
        <shaderMaterial
          ref={backMatRef}
          vertexShader={HOLO_SURFACE_VERT}
          fragmentShader={HOLO_SURFACE_FRAG}
          uniforms={backUniforms}
          transparent
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* 2. Transparent geometric holographic wireframe lattice */}
      <mesh geometry={geometries.wireMeshGeo} renderOrder={4}>
        <meshBasicMaterial
          ref={wireframeMatRef}
          color="#8BF5FF"
          wireframe
          transparent
          opacity={0.14}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* 3. Front curved transparent holographic surface */}
      <mesh geometry={geometries.frontDomeGeo} renderOrder={9}>
        <shaderMaterial
          ref={frontMatRef}
          vertexShader={HOLO_SURFACE_VERT}
          fragmentShader={HOLO_SURFACE_FRAG}
          uniforms={frontUniforms}
          transparent
          toneMapped={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* 4. Slightly beveled holographic perimeter depth edge */}
      <mesh geometry={geometries.bevelRibbonGeo} renderOrder={10}>
        <shaderMaterial
          ref={bevelMatRef}
          vertexShader={HOLO_SURFACE_VERT}
          fragmentShader={HOLO_SURFACE_FRAG}
          uniforms={bevelUniforms}
          transparent
          toneMapped={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* 5. Outer Bright Cyan Holographic Outline */}
      <lineSegments geometry={geometries.outerOutlineGeo} renderOrder={12}>
        <shaderMaterial
          ref={outerLineMatRef}
          vertexShader={HOLO_OUTLINE_VERT}
          fragmentShader={HOLO_OUTLINE_FRAG}
          uniforms={outerLineUniforms}
          transparent
          toneMapped={false}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      {/* 6. Middle Electric Blue Transparent Outline */}
      <lineSegments geometry={geometries.middleOutlineGeo} renderOrder={12}>
        <shaderMaterial
          ref={middleLineMatRef}
          vertexShader={HOLO_OUTLINE_VERT}
          fragmentShader={HOLO_OUTLINE_FRAG}
          uniforms={middleLineUniforms}
          transparent
          toneMapped={false}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      {/* 7. Inner Thin White-Cyan Illuminated Outline */}
      <lineSegments geometry={geometries.innerOutlineGeo} renderOrder={13}>
        <shaderMaterial
          ref={innerLineMatRef}
          vertexShader={HOLO_OUTLINE_VERT}
          fragmentShader={HOLO_OUTLINE_FRAG}
          uniforms={innerLineUniforms}
          transparent
          toneMapped={false}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}
