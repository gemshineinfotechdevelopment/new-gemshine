"use client";
import { useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef, useEffect } from "react";
import * as THREE from "three";

const CYAN = "#00e5ff", BLUE = "#0066ff", NEON = "#00a3ff";

/** Deterministic random so scenes look identical on every visit. */
function rng(seed: number) { return () => ((seed = (seed * 16807) % 2147483647) / 2147483647); }

function onSphere(i: number, n: number, r: number) {
  const y = 1 - (i / (n - 1)) * 2, s = Math.sqrt(1 - y * y), a = i * 2.399963;
  return new THREE.Vector3(Math.cos(a) * s * r, y * r, Math.sin(a) * s * r);
}

export function Globe({ radius, dots }: { radius: number; dots: number }) {
  const ref = useRef<THREE.Group>(null);
  const positions = useMemo(() => new Float32Array(Array.from({ length: dots }, (_, i) => onSphere(i, dots, radius).toArray()).flat()), [dots, radius]);
  const grid = useMemo(() => {
    const pts: number[] = [];
    const push = (f: (a: number) => [number, number, number]) => {
      for (let i = 0; i < 96; i++) pts.push(...f((i / 96) * Math.PI * 2), ...f(((i + 1) / 96) * Math.PI * 2));
    };
    for (let k = 0; k < 8; k++) { const t = (k / 8) * Math.PI; push((a) => [Math.cos(a) * Math.cos(t) * radius, Math.sin(a) * radius, Math.cos(a) * Math.sin(t) * radius]); }
    for (const lat of [-0.9, -0.45, 0, 0.45, 0.9]) push((a) => [Math.cos(a) * Math.cos(lat) * radius, Math.sin(lat) * radius, Math.sin(a) * Math.cos(lat) * radius]);
    return new Float32Array(pts);
  }, [radius]);
  useFrame((_, dt) => { if (ref.current) ref.current.rotation.y += Math.min(dt, 0.05) * 0.09; });
  return (
    <group rotation={[0.28, 0, -0.18]}>
      <group ref={ref}>
        <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
          <pointsMaterial color={NEON} size={0.028} transparent opacity={0.85} depthWrite={false} /></points>
        <lineSegments><bufferGeometry><bufferAttribute attach="attributes-position" args={[grid, 3]} /></bufferGeometry>
          <lineBasicMaterial color={BLUE} transparent opacity={0.26} depthWrite={false} /></lineSegments>
      </group>
      <mesh><sphereGeometry args={[radius * 0.975, 32, 24]} /><meshStandardMaterial color="#031233" transparent opacity={0.82} roughness={0.55} metalness={0.4} /></mesh>
      <mesh scale={1.09}>
        <sphereGeometry args={[radius, 32, 24]} />
        <shaderMaterial transparent depthWrite={false} side={THREE.BackSide} blending={THREE.AdditiveBlending}
          vertexShader="varying vec3 n; void main(){ n = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }"
          fragmentShader="varying vec3 n; void main(){ float i = pow(clamp(-n.z*2.2,0.,1.),1.8); gl_FragColor = vec4(0.,0.48,1.,i*0.55); }" />
      </mesh>
    </group>
  );
}

/** Arcs between nodes on a sphere, each carrying a travelling data pulse. */
export function Network({ radius, count }: { radius: number; count: number }) {
  const ref = useRef<THREE.Group>(null);
  const pulses = useRef<(THREE.Mesh | null)[]>([]);
  const arcs = useMemo(() => {
    const r = rng(7);
    const pick = () => onSphere(Math.floor(r() * 80), 80, radius);
    return Array.from({ length: count }, () => {
      const a = pick(); let b = pick();
      for (let i = 0; i < 12 && (a.distanceTo(b) < radius * 0.5 || a.distanceTo(b) > radius * 1.6); i++) b = pick();
      const mid = a.clone().add(b).normalize().multiplyScalar(radius * (1.12 + a.distanceTo(b) * 0.09));
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      return { curve, tube: new THREE.TubeGeometry(curve, 20, 0.006, 4), offset: r(), speed: 0.12 + r() * 0.2 };
    });
  }, [radius, count]);
  useFrame(({ clock }, dt) => {
    if (ref.current) ref.current.rotation.y += Math.min(dt, 0.05) * 0.09;
    arcs.forEach((a, i) => pulses.current[i]?.position.copy(a.curve.getPoint((a.offset + clock.elapsedTime * a.speed) % 1)));
  });
  return (
    <group rotation={[0.28, 0, -0.18]}><group ref={ref}>
      {arcs.map((a, i) => (
        <group key={i}>
          <mesh geometry={a.tube}><meshBasicMaterial color={NEON} transparent opacity={0.5} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
          <mesh position={a.curve.v0}><sphereGeometry args={[0.032, 8, 8]} /><meshBasicMaterial color={CYAN} /></mesh>
          <mesh ref={(m) => { pulses.current[i] = m; }} position={a.curve.getPoint(a.offset)}><sphereGeometry args={[0.026, 8, 8]} /><meshBasicMaterial color="#d8fbff" /></mesh>
        </group>
      ))}
    </group></group>
  );
}

function shieldShape(s: number) {
  const p = new THREE.Shape();
  p.moveTo(0, 1.3 * s);
  p.bezierCurveTo(0.35 * s, 1.08 * s, 0.72 * s, 0.98 * s, 1.08 * s, 0.94 * s);
  p.lineTo(1.08 * s, 0.1 * s);
  p.bezierCurveTo(1.06 * s, -0.62 * s, 0.6 * s, -1.05 * s, 0, -1.34 * s);
  p.bezierCurveTo(-0.6 * s, -1.05 * s, -1.06 * s, -0.62 * s, -1.08 * s, 0.1 * s);
  p.lineTo(-1.08 * s, 0.94 * s);
  p.bezierCurveTo(-0.72 * s, 0.98 * s, -0.35 * s, 1.08 * s, 0, 1.3 * s);
  return p;
}

export function Shield({ scale = 1, position = [0, 0, 0] as [number, number, number], castShadow = false }) {
  const ref = useRef<THREE.Group>(null);
  const scan = useRef<THREE.Mesh>(null);
  const geo = useMemo(() => {
    const ring = shieldShape(1);
    ring.holes.push(new THREE.Path(shieldShape(0.86).getPoints(28)));
    const rim = new THREE.ExtrudeGeometry(ring, { depth: 0.16, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.035, bevelSegments: 2, curveSegments: 18 });
    const face = new THREE.ExtrudeGeometry(shieldShape(0.87), { depth: 0.05, bevelEnabled: false, curveSegments: 18 });
    const holo = new THREE.BufferGeometry().setFromPoints(shieldShape(1.15).getPoints(32));
    const inner = new THREE.BufferGeometry().setFromPoints(shieldShape(0.72).getPoints(32));
    const check = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.38, 0.04], [-0.1, -0.27], [0.43, 0.36]].map(([x, y]) => new THREE.Vector3(x, y, 0)), false, "catmullrom", 0.02), 24, 0.065, 8);
    return { rim, face, holo, inner, check };
  }, []);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (ref.current) { ref.current.rotation.y = Math.sin(t * 0.55) * 0.55; ref.current.position.y = position[1] + Math.sin(t * 0.9) * 0.07; }
    if (scan.current) { const y = Math.sin(t * 1.1); scan.current.position.y = y * 0.85; scan.current.scale.x = y < -0.4 ? 1 + (y + 0.4) * 1.1 : 1; }
  });
  return (
    <group ref={ref} position={position} scale={scale} rotation={[0, -0.25, 0]}>
      <mesh geometry={geo.rim} position-z={-0.08} castShadow={castShadow}><meshStandardMaterial color="#0a74ff" metalness={0.75} roughness={0.22} emissive="#0040b0" emissiveIntensity={0.55} /></mesh>
      <mesh geometry={geo.face} position-z={-0.03}><meshStandardMaterial color="#0b4fd6" transparent opacity={0.38} metalness={0.45} roughness={0.18} depthWrite={false} side={THREE.DoubleSide} /></mesh>
      <lineLoop geometry={geo.holo} position-z={0.22}><lineBasicMaterial color={CYAN} transparent opacity={0.7} /></lineLoop>
      <lineLoop geometry={geo.inner} position-z={0.08}><lineBasicMaterial color={CYAN} transparent opacity={0.45} /></lineLoop>
      <mesh geometry={geo.check} position-z={0.14} castShadow={castShadow}><meshStandardMaterial color="#c9fbff" emissive={CYAN} emissiveIntensity={1.1} /></mesh>
      <mesh ref={scan} position-z={0.1}><planeGeometry args={[1.75, 0.025]} /><meshBasicMaterial color={CYAN} transparent opacity={0.65} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    </group>
  );
}

/** Renders a transparent PNG/WebP image as an extruded, volumetric 3D object with metallic edge layers. */
export function Image3D({ src, size = 2.35, aspect = 1, position = [0, 0, 0] as [number, number, number], reduced = false }: { src: string; size?: number; aspect?: number; position?: [number, number, number]; reduced?: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const tex = useMemo(() => {
    const t = new THREE.TextureLoader().load(src);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, [src]);
  useEffect(() => () => tex.dispose(), [tex]);

  const depth = 0.14;
  const innerSlices = useMemo(() => Array.from({ length: 12 }, (_, i) => -depth / 2 + ((i + 1) / 13) * depth), []);

  useFrame(({ clock }, dt) => {
    if (!ref.current || reduced) return;
    ref.current.rotation.y += Math.min(dt, 0.05) * 0.65;
    ref.current.rotation.x = Math.sin(clock.elapsedTime * 0.8) * 0.08;
    ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * 1.1) * 0.07;
  });

  const width = size * aspect;
  return (
    <group ref={ref} position={position}>
      <mesh position-z={depth / 2}>
        <planeGeometry args={[width, size]} />
        <meshStandardMaterial map={tex} emissive="#0066ff" emissiveMap={tex} emissiveIntensity={0.45} metalness={0.4} roughness={0.22} transparent alphaTest={0.5} />
      </mesh>
      <mesh position-z={-depth / 2} rotation-y={Math.PI}>
        <planeGeometry args={[width, size]} />
        <meshStandardMaterial map={tex} emissive="#0066ff" emissiveMap={tex} emissiveIntensity={0.45} metalness={0.4} roughness={0.22} transparent alphaTest={0.5} />
      </mesh>
      {innerSlices.map((z, i) => (
        <mesh key={i} position-z={z}>
          <planeGeometry args={[width, size]} />
          <meshStandardMaterial map={tex} color="#2d6cb5" emissive="#0044aa" emissiveIntensity={0.35} metalness={0.85} roughness={0.25} transparent alphaTest={0.5} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

export function Rings({ radius }: { radius: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => { ref.current?.children.forEach((c, i) => { c.rotation.z += Math.min(dt, 0.05) * (i % 2 ? -0.22 : 0.16); }); });
  return (
    <group ref={ref}>
      {[[1.32, 0.2, 1], [1.08, -0.5, 1.08], [1.55, 0.55, 0.93]].map(([x, y, s], i) => (
        <group key={i} rotation={[x, y, i]}>
          <mesh><torusGeometry args={[radius * s, 0.006, 6, 80, i ? Math.PI * 1.55 : Math.PI * 2]} /><meshBasicMaterial color={i === 1 ? CYAN : NEON} transparent opacity={0.55} /></mesh>
          <mesh position={[radius * s, 0, 0]}><octahedronGeometry args={[0.065]} /><meshBasicMaterial color={CYAN} /></mesh>
        </group>
      ))}
    </group>
  );
}

export function Particles({ count, spread }: { count: number; spread: number }) {
  const ref = useRef<THREE.Points>(null);
  const pos = useMemo(() => { const r = rng(19); return new Float32Array(Array.from({ length: count * 3 }, (_, i) => (r() - 0.5) * (i % 3 === 2 ? 7 : spread))); }, [count, spread]);
  useFrame(({ clock }) => { if (ref.current) ref.current.rotation.y = Math.sin(clock.elapsedTime * 0.05) * 0.3; });
  return (
    <points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" args={[pos, 3]} /></bufferGeometry>
      <pointsMaterial color={CYAN} size={0.025} transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} /></points>
  );
}

export function DataStreams({ count }: { count: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const data = useMemo(() => { const r = rng(31); return Array.from({ length: count }, () => ({ y: (r() - 0.5) * 5.5, z: -1 - r() * 4, x: r() * 18, v: 0.7 + r() * 2.2, l: 0.2 + r() * 0.9 })); }, [count]);
  const o = useMemo(() => new THREE.Object3D(), []);
  const place = (t: number) => {
    if (!ref.current) return;
    data.forEach((d, i) => { o.position.set(((d.x + t * d.v) % 18) - 9, d.y, d.z); o.scale.set(d.l, 1, 1); o.updateMatrix(); ref.current!.setMatrixAt(i, o.matrix); });
    ref.current.instanceMatrix.needsUpdate = true;
  };
  useLayoutEffect(() => place(0));
  useFrame(({ clock }) => place(clock.elapsedTime));
  return <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}><boxGeometry args={[1, 0.012, 0.012]} /><meshBasicMaterial color={NEON} transparent opacity={0.65} blending={THREE.AdditiveBlending} depthWrite={false} /></instancedMesh>;
}

/** A hexagonal barrier whose cells light up as a wave passes through. */
export function Firewall() {
  const ref = useRef<THREE.Group>(null);
  const cells = useMemo(() => Array.from({ length: 35 }, (_, i) => { const c = i % 5, r = Math.floor(i / 5); return [(c - 2) * 0.43, (r - 3) * 0.49 + (c % 2) * 0.245, 0] as [number, number, number]; }), []);
  const hex = useMemo(() => { const g = new THREE.CircleGeometry(0.255, 6); return { fill: g, edge: new THREE.EdgesGeometry(g) }; }, []);
  useFrame(({ clock }) => {
    ref.current?.children.forEach((cell, i) => {
      const wave = Math.pow(Math.max(0, Math.sin(clock.elapsedTime * 1.8 - cells[i][1] * 1.7 - cells[i][0])), 4);
      ((cell.children[0] as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.05 + wave * 0.5;
      cell.position.z = wave * 0.22;
    });
  });
  return (
    <group rotation={[0, -0.5, 0]}><group ref={ref}>
      {cells.map((p, i) => (
        <group key={i} position={p}>
          <mesh geometry={hex.fill} scale={0.9}><meshBasicMaterial color={BLUE} transparent opacity={0.1 + (i % 4) * 0.06} side={THREE.DoubleSide} depthWrite={false} /></mesh>
          <lineSegments geometry={hex.edge} scale={0.94}><lineBasicMaterial color={CYAN} transparent opacity={0.7} /></lineSegments>
        </group>
      ))}
    </group></group>
  );
}

export function Floor() {
  const ref = useRef<THREE.GridHelper>(null);
  useFrame(({ clock }) => { if (ref.current) ref.current.position.z = (clock.elapsedTime * 0.35) % 1; });
  return <gridHelper ref={ref} args={[40, 40, BLUE, "#0a2f73"]} position-y={-3.1} material-transparent material-opacity={0.3} />;
}

export function Wave({ cols, rows }: { cols: number; rows: number }) {
  const attr = useRef<THREE.BufferAttribute>(null);
  const initialPositions = useMemo(() => {
    const arr = new Float32Array(cols * rows * 3);
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const k = (i * rows + j) * 3;
        const x = (i / (cols - 1) - 0.5) * 22;
        const z = (j / (rows - 1)) * -12 + 4;
        arr[k] = x;
        arr[k + 2] = z;
        arr[k + 1] = -2.1 + Math.sin(x * 0.55) * 0.42 + Math.cos(z * 0.8) * 0.35;
      }
    }
    return arr;
  }, [cols, rows]);

  useFrame(({ clock }) => {
    const bufferAttr = attr.current;
    if (!bufferAttr) return;
    const t = clock.elapsedTime;
    const pos = bufferAttr.array as Float32Array;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const k = (i * rows + j) * 3;
        const x = (i / (cols - 1) - 0.5) * 22;
        const z = (j / (rows - 1)) * -12 + 4;
        pos[k] = x;
        pos[k + 2] = z;
        pos[k + 1] =
          -2.1 + Math.sin(x * 0.55 + t * 0.7) * 0.42 + Math.cos(z * 0.8 + t * 0.9) * 0.35;
      }
    }
    bufferAttr.needsUpdate = true;
  });

  return <points frustumCulled={false}><bufferGeometry><bufferAttribute ref={attr} attach="attributes-position" args={[initialPositions, 3]} /></bufferGeometry><pointsMaterial color={NEON} size={0.035} transparent opacity={0.8} depthWrite={false} blending={THREE.AdditiveBlending} /></points>;
}
