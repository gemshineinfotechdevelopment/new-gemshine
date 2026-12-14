"use client";
import marketingImg from "@/assets/digital-marketing.png";
import mobileImg from "@/assets/mobile.png";
import shieldImg from "@/assets/shield.png";
import webDevImg from "@/assets/website-development.png";
import { Image3D } from "./parts";
import type { ServiceKey } from "@/lib/site";

/* Commented out while ISO & Policy cards are hidden:
import { useFrame } from "@react-three/fiber";
import { useRef, type ReactNode } from "react";
import * as THREE from "three";

const Solid = () => <meshStandardMaterial color="#0a6cff" metalness={0.65} roughness={0.25} emissive="#0038a0" emissiveIntensity={0.6} />;
const Light = () => <meshStandardMaterial color="#baf8ff" emissive="#00e5ff" emissiveIntensity={0.9} />;
type V = [number, number, number];
const Box = ({ s, p, light }: { s: V; p: V; light?: boolean }) => <mesh position={p}><boxGeometry args={s} />{light ? <Light /> : <Solid />}</mesh>;

function Spin({ children, speed = 1 }: { children: ReactNode; speed?: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => { if (ref.current) { ref.current.rotation.y = Math.sin(clock.elapsedTime * 0.8 * speed) * 0.6; ref.current.position.y = Math.sin(clock.elapsedTime * 1.4) * 0.05; } });
  return <group ref={ref} rotation={[0, -0.4, 0]}>{children}</group>;
}

function Iso() {
  return (<Spin speed={1.15}>
    <group position-y={0.24}>
      <mesh rotation-x={Math.PI / 2}><cylinderGeometry args={[0.82, 0.82, 0.18, 24]} /><Solid /></mesh>
      <mesh position-z={0.12}><torusGeometry args={[0.6, 0.045, 10, 48]} /><Light /></mesh>
      <Box s={[0.3, 0.1, 0.1]} p={[-0.18, -0.07, 0.14]} light />
      <group position={[0.1, 0.02, 0.14]} rotation-z={0.85}><Box s={[0.58, 0.1, 0.1]} p={[0, 0, 0]} light /></group>
    </group>
    {[-1, 1].map((d) => <group key={d} position={[d * 0.34, -0.78, -0.08]} rotation-z={d * 0.3}><Box s={[0.3, 0.8, 0.07]} p={[0, 0, 0]} /></group>)}
  </Spin>);
}

function Policy() {
  return (<Spin>
    {[2, 1, 0].map((i) => <group key={i} position={[i * 0.2 - 0.2, i * 0.14 - 0.14, -i * 0.3]}><Box s={[1.35, 1.75, 0.09]} p={[0, 0, 0]} /></group>)}
    <group position={[-0.2, -0.14, 0.07]}>{[0.5, 0.22, -0.06, -0.34].map((y, i) => <Box key={y} s={[i === 3 ? 0.55 : 0.95, 0.09, 0.05]} p={[i === 3 ? -0.2 : 0, y, 0]} light />)}</group>
  </Spin>);
}
*/

export default function ServiceIcon({ kind, reduced = false }: { kind: ServiceKey; reduced?: boolean }) {
  if (kind === "security") return <Image3D src={shieldImg.src} size={2.95} reduced={reduced} />;
  if (kind === "web") return <Image3D src={webDevImg.src} size={2.85} reduced={reduced} />;
  if (kind === "marketing") return <Image3D src={marketingImg.src} size={2.9} reduced={reduced} />;
  return <Image3D src={mobileImg.src} size={2.35} aspect={735 / 490} reduced={reduced} />;
}
