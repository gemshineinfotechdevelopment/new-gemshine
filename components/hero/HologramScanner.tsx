"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import {
  createCurvedHoloSurfaceGeometry,
  type HologramEntranceState,
} from "./HologramMaterial";

const SCANNER_VERT = /* glsl */ `
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SCANNER_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uScanY;
  uniform float uReveal;
  uniform float uReduced;

  varying vec3 vLocalPos;

  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }

  void main() {
    float t = uTime * (1.0 - uReduced);

    // Distance measured upward behind the top-to-bottom descending scan beam
    float distAbove = vLocalPos.y - uScanY;

    // Bright crisp horizontal leading laser line
    float beamCore = exp(-pow(distAbove / 0.024, 2.0));

    // Smooth glowing trail behind (above) the descending scanning beam
    float trailMask = step(0.0, distAbove) * exp(-distAbove * 3.4);

    // Fine horizontal holographic scanlines inside the trail
    float fineLines = 0.58 + 0.42 * sin(vLocalPos.y * 125.0 - t * 8.0);

    // Occasional subtle digital interference band jitter
    float glitchBar = pow(max(0.0, sin(t * 2.1 + floor(vLocalPos.y * 20.0))), 16.0)
                    * step(0.72, hash11(floor(t * 14.0 + vLocalPos.y * 15.0)));

    vec3 cyan = vec3(0.0, 0.90, 1.0);
    vec3 whiteCyan = vec3(0.91, 0.99, 1.0);

    vec3 col = mix(cyan, whiteCyan, beamCore * 0.85) * (1.0 + beamCore * 1.25);
    col += cyan * glitchBar * 0.65;

    float alpha = (beamCore * 0.92 + trailMask * fineLines * 0.42 + glitchBar * 0.18 * (0.2 + trailMask)) * uReveal;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;

/**
 * Continuous Top-to-Bottom Holographic Scanning Beam masked cleanly to the curved shield:
 * - Travels smoothly top (+1.52) to bottom (-1.54) and restarts at the top
 * - Publishes active Y height via `scanYRef` so internal nodes and borders illuminate as it passes
 * - Includes glowing trail, horizontal holographic scanlines & subtle digital interference
 */
export function HologramScanner({
  reduced,
  entranceRef,
  scanYRef,
}: {
  reduced: boolean;
  entranceRef: RefObject<HologramEntranceState>;
  scanYRef: RefObject<number>;
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const scanMaskGeo = useMemo(
    () =>
      createCurvedHoloSurfaceGeometry({
        maxRFrac: 0.94,
        radialSteps: 18,
        angularSteps: 96,
        zAt: (rFrac) => 0.055 + (1 - rFrac * rFrac) * 0.135,
      }),
    [],
  );

  useEffect(() => () => scanMaskGeo.dispose(), [scanMaskGeo]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScanY: { value: 0.2 },
      uReveal: { value: 1 },
      uReduced: { value: reduced ? 1 : 0 },
    }),
    [reduced],
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const reveal = entranceRef.current?.scanner ?? 1;

    // Continuous top-to-bottom sweep every 3.4 seconds
    const cycle = reduced ? 0.45 : (t / 3.4) % 1;
    const scanY = 1.54 - cycle * 3.12;
    scanYRef.current = scanY;

    if (matRef.current) {
      matRef.current.uniforms.uTime.value = t;
      matRef.current.uniforms.uScanY.value = scanY;
      matRef.current.uniforms.uReveal.value = reveal;
      matRef.current.uniforms.uReduced.value = reduced ? 1 : 0;
    }
  });

  return (
    <mesh geometry={scanMaskGeo} renderOrder={11}>
      <shaderMaterial
        ref={matRef}
        vertexShader={SCANNER_VERT}
        fragmentShader={SCANNER_FRAG}
        uniforms={uniforms}
        transparent
        toneMapped={false}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}
