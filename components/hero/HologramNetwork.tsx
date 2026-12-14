"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import {
  isInsideHoloShield,
  type DeviceTier,
  type HologramEntranceState,
} from "./HologramMaterial";

const COLOR_WHITE_GLOW = new THREE.Color("#E8FCFF");
const COLOR_LIGHT_AQUA = new THREE.Color("#8BF5FF");
const COLOR_CYAN = new THREE.Color("#00E5FF");
const COLOR_ELECTRIC_BLUE = new THREE.Color("#00BFFF");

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

const NET_LINE_VERT = /* glsl */ `
  attribute float aEdgeDist;
  attribute float aPhase;
  attribute vec3 aColor;

  varying float vEdgeDist;
  varying float vPhase;
  varying float vPosY;
  varying vec3 vColor;

  void main() {
    vEdgeDist = aEdgeDist;
    vPhase = aPhase;
    vPosY = position.y;
    vColor = aColor;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const NET_LINE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uReveal;
  uniform float uScanY;
  uniform float uScannerActive;
  uniform float uReduced;

  varying float vEdgeDist;
  varying float vPhase;
  varying float vPosY;
  varying vec3 vColor;

  void main() {
    float t = uTime * (1.0 - uReduced);

    float progMask = smoothstep(vEdgeDist - 0.16, vEdgeDist + 0.04, uReveal * 1.16);
    float wave = 0.72 + 0.28 * sin(t * 1.9 + vPhase);

    // Illuminate connecting lines when vertical scanner passes
    float scanHit = exp(-pow(vPosY - uScanY, 2.0) * 32.0) * 0.75 * uScannerActive;

    vec3 col = mix(vColor, vec3(0.91, 0.99, 1.0), scanHit * 0.5) * (0.9 + 0.35 * wave + scanHit);
    float alpha = (0.36 + 0.22 * wave + scanHit * 0.45) * progMask * uReveal;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;

const NET_NODE_VERT = /* glsl */ `
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aPhase;
  attribute float aNormDist;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uReveal;
  uniform float uScanY;
  uniform float uScannerActive;
  uniform float uReduced;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vFlare;

  void main() {
    float t = uTime * (1.0 - uReduced);
    float progMask = smoothstep(aNormDist - 0.14, aNormDist + 0.05, uReveal * 1.15);

    float pulse = 0.8 + 0.2 * sin(t * 2.4 + aPhase);
    float randomFlare = pow(max(0.0, sin(t * 0.82 + aPhase * 2.9)), 10.0);
    float scanHit = exp(-pow(position.y - uScanY, 2.0) * 38.0) * 0.9 * uScannerActive;
    float totalBoost = clamp(randomFlare + scanHit, 0.0, 1.4);

    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    float dist = max(1.0, -mvPos.z);

    gl_PointSize = clamp(aSize * (1.0 + totalBoost * 0.55) * uPixelRatio * (5.2 / dist), 3.0, 44.0);
    vColor = mix(aColor, vec3(0.91, 0.99, 1.0), clamp(totalBoost * 0.65, 0.0, 0.85));
    vFlare = totalBoost;
    vAlpha = clamp((0.76 + totalBoost * 0.45) * pulse * progMask * uReveal, 0.0, 1.0);

    gl_Position = projectionMatrix * mvPos;
  }
`;

const NET_NODE_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vFlare;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5)) * 2.0;
    if (d > 1.0) discard;

    float core = exp(-d * d * 18.0);
    float halo = exp(-d * d * 4.5) * 0.56;
    vec3 col = mix(vColor, vec3(0.94, 0.99, 1.0), core * 0.68) * (1.0 + vFlare * 0.85);
    gl_FragColor = vec4(col, (core + halo) * vAlpha);
  }
`;

const PULSE_PACKET_VERT = /* glsl */ `
  attribute vec3 aStart;
  attribute vec3 aEnd;
  attribute float aPhase;
  attribute float aSpeed;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uReveal;
  uniform float uReduced;

  varying float vAlpha;

  void main() {
    float t = uTime * (1.0 - uReduced);
    float p = fract(t * aSpeed + aPhase);
    vec3 pos = mix(aStart, aEnd, p);

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    float dist = max(1.0, -mvPos.z);

    float fadeEnds = sin(p * 3.14159265);
    gl_PointSize = clamp(3.5 * uPixelRatio * (5.2 / dist), 2.0, 20.0);
    vAlpha = fadeEnds * uReveal;

    gl_Position = projectionMatrix * mvPos;
  }
`;

const PULSE_PACKET_FRAG = /* glsl */ `
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5)) * 2.0;
    if (d > 1.0) discard;
    float glow = exp(-d * d * 8.5);
    gl_FragColor = vec4(vec3(0.84, 0.98, 1.0) * 1.45, glow * vAlpha);
  }
`;

interface NetNode {
  x: number;
  y: number;
  z: number;
  size: number;
  phase: number;
  color: THREE.Color;
  normDist: number;
}

/**
 * Internal Holographic Cybersecurity Network contained inside the shield:
 * - Glowing circular/spherical nodes illuminated dynamically by the sweeping scanner
 * - Progressive interconnected links, geometric holographic pattern rings & traveling data pulses
 * - Floating tiny network particles with subtle independent drift
 */
export function HologramNetwork({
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
  const networkGroupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring1MatRef = useRef<THREE.MeshBasicMaterial>(null);
  const ring2MatRef = useRef<THREE.MeshBasicMaterial>(null);

  const lineMatRef = useRef<THREE.ShaderMaterial>(null);
  const nodeMatRef = useRef<THREE.ShaderMaterial>(null);
  const packetMatRef = useRef<THREE.ShaderMaterial>(null);
  const dustMatRef = useRef<THREE.PointsMaterial>(null);
  const dustPointsRef = useRef<THREE.Points>(null);

  const nodeCount = tier === "desktop" ? 46 : tier === "tablet" ? 30 : 20;
  const dustCount = tier === "desktop" ? 70 : tier === "tablet" ? 42 : 24;

  const {
    lineGeo,
    nodeGeo,
    packetGeo,
    dustGeo,
    geoRing1,
    geoRing2,
  } = useMemo(() => {
    const rand = mulberry32(5173);
    const nodes: NetNode[] = [];

    // Key geometric anchor points inside the shield
    const anchors: [number, number, number, number][] = [
      [0, 0.14, 0.03, 0.04],
      [-0.32, 0.36, 0.01, 0.028],
      [0.32, 0.36, -0.01, 0.028],
      [0, -0.22, 0.02, 0.03],
      [-0.26, -0.52, -0.015, 0.024],
      [0.26, -0.52, 0.015, 0.024],
      [0, 0.68, 0.0, 0.026],
      [0, -0.88, 0.005, 0.024],
    ];

    anchors.forEach(([x, y, z, size], idx) => {
      nodes.push({
        x,
        y,
        z,
        size,
        phase: rand() * Math.PI * 2,
        color: idx === 0 ? COLOR_WHITE_GLOW : idx < 4 ? COLOR_LIGHT_AQUA : COLOR_CYAN,
        normDist: Math.min(1, Math.hypot(x, y - 0.1) / 1.18),
      });
    });

    let tries = 0;
    while (nodes.length < nodeCount && tries < 1400) {
      tries++;
      const x = (rand() - 0.5) * 1.85;
      const y = -1.18 + rand() * 2.25;
      if (!isInsideHoloShield(x, y, 0.76)) continue;

      let tooClose = false;
      for (const n of nodes) {
        if (Math.hypot(n.x - x, n.y - y) < 0.21) {
          tooClose = true;
          break;
        }
      }
      if (tooClose) continue;

      const cRand = rand();
      const color =
        cRand < 0.18
          ? COLOR_WHITE_GLOW
          : cRand < 0.52
            ? COLOR_LIGHT_AQUA
            : cRand < 0.82
              ? COLOR_CYAN
              : COLOR_ELECTRIC_BLUE;

      nodes.push({
        x,
        y,
        z: (rand() - 0.5) * 0.08,
        size: 0.014 + rand() * 0.015,
        phase: rand() * Math.PI * 2,
        color,
        normDist: Math.min(1, Math.hypot(x, y - 0.1) / 1.2),
      });
    }

    // Balanced edges bounded strictly inside shield
    const edges: [number, number][] = [];
    const seen = new Set<string>();
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      const neighbors: { idx: number; d: number }[] = [];
      for (let j = 0; j < nodes.length; j++) {
        if (i === j) continue;
        const d = Math.hypot(a.x - nodes[j].x, a.y - nodes[j].y);
        if (d < 0.64) neighbors.push({ idx: j, d });
      }
      neighbors.sort((u, v) => u.d - v.d);

      const maxConn = i < 4 ? 4 : 3;
      let count = 0;
      for (const cand of neighbors) {
        if (count >= maxConn) break;
        const key = i < cand.idx ? `${i}-${cand.idx}` : `${cand.idx}-${i}`;
        if (seen.has(key)) {
          count++;
          continue;
        }
        const b = nodes[cand.idx];
        if (!isInsideHoloShield((a.x + b.x) * 0.5, (a.y + b.y) * 0.5, 0.77)) continue;
        seen.add(key);
        edges.push([i, cand.idx]);
        count++;
      }
    }

    const lVerts = new Float32Array(edges.length * 6);
    const lCols = new Float32Array(edges.length * 6);
    const lDist = new Float32Array(edges.length * 2);
    const lPhase = new Float32Array(edges.length * 2);

    edges.forEach(([ia, ib], idx) => {
      const a = nodes[ia];
      const b = nodes[ib];
      const p6 = idx * 6;
      lVerts[p6] = a.x;
      lVerts[p6 + 1] = a.y;
      lVerts[p6 + 2] = a.z;
      lVerts[p6 + 3] = b.x;
      lVerts[p6 + 4] = b.y;
      lVerts[p6 + 5] = b.z;

      const c = idx % 3 === 0 ? COLOR_LIGHT_AQUA : idx % 2 === 0 ? COLOR_CYAN : COLOR_ELECTRIC_BLUE;
      lCols[p6] = c.r;
      lCols[p6 + 1] = c.g;
      lCols[p6 + 2] = c.b;
      lCols[p6 + 3] = c.r;
      lCols[p6 + 4] = c.g;
      lCols[p6 + 5] = c.b;

      const ph = rand() * Math.PI * 2;
      lDist[idx * 2] = a.normDist;
      lDist[idx * 2 + 1] = b.normDist;
      lPhase[idx * 2] = ph;
      lPhase[idx * 2 + 1] = ph;
    });

    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute("position", new THREE.BufferAttribute(lVerts, 3));
    lGeo.setAttribute("aColor", new THREE.BufferAttribute(lCols, 3));
    lGeo.setAttribute("aEdgeDist", new THREE.BufferAttribute(lDist, 1));
    lGeo.setAttribute("aPhase", new THREE.BufferAttribute(lPhase, 1));

    const nPos = new Float32Array(nodes.length * 3);
    const nCol = new Float32Array(nodes.length * 3);
    const nSize = new Float32Array(nodes.length);
    const nPhase = new Float32Array(nodes.length);
    const nDist = new Float32Array(nodes.length);

    nodes.forEach((n, i) => {
      nPos[i * 3] = n.x;
      nPos[i * 3 + 1] = n.y;
      nPos[i * 3 + 2] = n.z;
      nCol[i * 3] = n.color.r;
      nCol[i * 3 + 1] = n.color.g;
      nCol[i * 3 + 2] = n.color.b;
      nSize[i] = n.size * 215;
      nPhase[i] = n.phase;
      nDist[i] = n.normDist;
    });

    const gGeo = new THREE.BufferGeometry();
    gGeo.setAttribute("position", new THREE.BufferAttribute(nPos, 3));
    gGeo.setAttribute("aColor", new THREE.BufferAttribute(nCol, 3));
    gGeo.setAttribute("aSize", new THREE.BufferAttribute(nSize, 1));
    gGeo.setAttribute("aPhase", new THREE.BufferAttribute(nPhase, 1));
    gGeo.setAttribute("aNormDist", new THREE.BufferAttribute(nDist, 1));

    const chosenEdges = edges.filter((_, idx) => idx % 2 === 0);
    const pkPos = new Float32Array(chosenEdges.length * 3);
    const pkStart = new Float32Array(chosenEdges.length * 3);
    const pkEnd = new Float32Array(chosenEdges.length * 3);
    const pkPhase = new Float32Array(chosenEdges.length);
    const pkSpeed = new Float32Array(chosenEdges.length);

    chosenEdges.forEach(([ia, ib], idx) => {
      const a = rand() < 0.5 ? nodes[ia] : nodes[ib];
      const b = a === nodes[ia] ? nodes[ib] : nodes[ia];
      pkPos[idx * 3] = a.x;
      pkPos[idx * 3 + 1] = a.y;
      pkPos[idx * 3 + 2] = a.z;
      pkStart[idx * 3] = a.x;
      pkStart[idx * 3 + 1] = a.y;
      pkStart[idx * 3 + 2] = a.z;
      pkEnd[idx * 3] = b.x;
      pkEnd[idx * 3 + 1] = b.y;
      pkEnd[idx * 3 + 2] = b.z;
      pkPhase[idx] = rand();
      pkSpeed[idx] = 0.28 + rand() * 0.42;
    });

    const pkGeo = new THREE.BufferGeometry();
    pkGeo.setAttribute("position", new THREE.BufferAttribute(pkPos, 3));
    pkGeo.setAttribute("aStart", new THREE.BufferAttribute(pkStart, 3));
    pkGeo.setAttribute("aEnd", new THREE.BufferAttribute(pkEnd, 3));
    pkGeo.setAttribute("aPhase", new THREE.BufferAttribute(pkPhase, 1));
    pkGeo.setAttribute("aSpeed", new THREE.BufferAttribute(pkSpeed, 1));

    const dustPts: number[] = [];
    let dustTries = 0;
    while (dustPts.length / 3 < dustCount && dustTries < 1000) {
      dustTries++;
      const dx = (rand() - 0.5) * 1.8;
      const dy = -1.15 + rand() * 2.2;
      if (!isInsideHoloShield(dx, dy, 0.74)) continue;
      dustPts.push(dx, dy, (rand() - 0.5) * 0.08);
    }
    const dGeo = new THREE.BufferGeometry();
    dGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(dustPts), 3));

    const r1 = new THREE.RingGeometry(0.46, 0.475, 48, 1, 0, Math.PI * 1.45);
    const r2 = new THREE.RingGeometry(0.32, 0.334, 6);

    return {
      lineGeo: lGeo,
      nodeGeo: gGeo,
      packetGeo: pkGeo,
      dustGeo: dGeo,
      geoRing1: r1,
      geoRing2: r2,
    };
  }, [nodeCount, dustCount]);

  useEffect(() => {
    return () => {
      lineGeo.dispose();
      nodeGeo.dispose();
      packetGeo.dispose();
      dustGeo.dispose();
      geoRing1.dispose();
      geoRing2.dispose();
    };
  }, [lineGeo, nodeGeo, packetGeo, dustGeo, geoRing1, geoRing2]);

  const lineUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uReveal: { value: 1 },
      uScanY: { value: 0 },
      uScannerActive: { value: 1 },
      uReduced: { value: reduced ? 1 : 0 },
    }),
    [reduced],
  );

  const nodeUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1.5 },
      uReveal: { value: 1 },
      uScanY: { value: 0 },
      uScannerActive: { value: 1 },
      uReduced: { value: reduced ? 1 : 0 },
    }),
    [reduced],
  );

  const packetUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1.5 },
      uReveal: { value: 1 },
      uReduced: { value: reduced ? 1 : 0 },
    }),
    [reduced],
  );

  useFrame(({ clock, gl }, dt) => {
    const safeDt = Math.min(dt, 0.05);
    const t = clock.elapsedTime;
    const dpr = Math.min(gl.getPixelRatio(), 2);
    const reveal = entranceRef.current?.network ?? 1;
    const scannerActive = entranceRef.current?.scanner ?? 1;
    const scanY = scanYRef.current ?? 0;

    // Independent subtle holographic network drift
    if (!reduced) {
      if (networkGroupRef.current) {
        networkGroupRef.current.rotation.y = Math.sin(t * 0.36) * 0.04;
      }
      if (ring1Ref.current) ring1Ref.current.rotation.z += safeDt * 0.22;
      if (ring2Ref.current) ring2Ref.current.rotation.z -= safeDt * 0.3;
      if (dustPointsRef.current) {
        dustPointsRef.current.position.y = Math.sin(t * 0.68) * 0.025;
      }
    }

    if (ring1MatRef.current) ring1MatRef.current.opacity = 0.28 * reveal;
    if (ring2MatRef.current) ring2MatRef.current.opacity = 0.36 * reveal;
    if (dustMatRef.current) dustMatRef.current.opacity = 0.52 * reveal;

    if (lineMatRef.current) {
      lineMatRef.current.uniforms.uTime.value = t;
      lineMatRef.current.uniforms.uReveal.value = reveal;
      lineMatRef.current.uniforms.uScanY.value = scanY;
      lineMatRef.current.uniforms.uScannerActive.value = scannerActive;
      lineMatRef.current.uniforms.uReduced.value = reduced ? 1 : 0;
    }
    if (nodeMatRef.current) {
      nodeMatRef.current.uniforms.uTime.value = t;
      nodeMatRef.current.uniforms.uPixelRatio.value = dpr;
      nodeMatRef.current.uniforms.uReveal.value = reveal;
      nodeMatRef.current.uniforms.uScanY.value = scanY;
      nodeMatRef.current.uniforms.uScannerActive.value = scannerActive;
      nodeMatRef.current.uniforms.uReduced.value = reduced ? 1 : 0;
    }
    if (packetMatRef.current) {
      packetMatRef.current.uniforms.uTime.value = t;
      packetMatRef.current.uniforms.uPixelRatio.value = dpr;
      packetMatRef.current.uniforms.uReveal.value = reveal;
      packetMatRef.current.uniforms.uReduced.value = reduced ? 1 : 0;
    }
  });

  return (
    <group ref={networkGroupRef}>
      {/* Geometric holographic target rings inside center */}
      <group position={[0, 0.14, 0.01]}>
        <mesh ref={ring1Ref} geometry={geoRing1} renderOrder={4}>
          <meshBasicMaterial
            ref={ring1MatRef}
            color="#00BFFF"
            transparent
            opacity={0.28}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
        <mesh ref={ring2Ref} geometry={geoRing2} position={[0, 0, 0.01]} renderOrder={4}>
          <meshBasicMaterial
            ref={ring2MatRef}
            color="#8BF5FF"
            transparent
            opacity={0.36}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Interconnected network lines */}
      <lineSegments geometry={lineGeo} renderOrder={5}>
        <shaderMaterial
          ref={lineMatRef}
          vertexShader={NET_LINE_VERT}
          fragmentShader={NET_LINE_FRAG}
          uniforms={lineUniforms}
          transparent
          toneMapped={false}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      {/* Glowing circular network nodes illuminated progressively & on scanner sweep */}
      <points geometry={nodeGeo} frustumCulled={false} renderOrder={7}>
        <shaderMaterial
          ref={nodeMatRef}
          vertexShader={NET_NODE_VERT}
          fragmentShader={NET_NODE_FRAG}
          uniforms={nodeUniforms}
          transparent
          toneMapped={false}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Travelling light pulses along selected network connections */}
      <points geometry={packetGeo} frustumCulled={false} renderOrder={8}>
        <shaderMaterial
          ref={packetMatRef}
          vertexShader={PULSE_PACKET_VERT}
          fragmentShader={PULSE_PACKET_FRAG}
          uniforms={packetUniforms}
          transparent
          toneMapped={false}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Floating internal micro-particles */}
      <points ref={dustPointsRef} geometry={dustGeo} renderOrder={6}>
        <pointsMaterial
          ref={dustMatRef}
          color="#8BF5FF"
          size={tier === "mobile" ? 0.025 : 0.019}
          transparent
          opacity={0.52}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
