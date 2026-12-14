"use client";

import dynamic from "next/dynamic";
import {
  Component,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { canUseWebGL, useMedia, useNear } from "@/lib/hooks";
import Fallback from "./Fallback";
import type { SceneProps } from "./three/Scene";

const Scene = dynamic(() => import("./three/Scene"), { ssr: false });
const subscribeNoop = () => () => {};

class Boundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function NearScene({
  fallback,
  reduced,
  small,
  ...scene
}: {
  fallback: ReactNode;
  reduced: boolean;
  small: boolean;
} & Pick<SceneProps, "variant" | "icon">) {
  const [settled, setSettled] = useState(scene.variant === "hero");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (scene.variant === "hero") return;
    const id = setTimeout(() => setSettled(true), 140);
    return () => clearTimeout(id);
  }, [scene.variant]);

  return (
    <>
      {!ready && fallback}
      {settled && (
        <Boundary fallback={fallback}>
          <Scene {...scene} reduced={reduced} small={small} onReady={() => setReady(true)} />
        </Boundary>
      )}
    </>
  );
}

/** Mounts a WebGL canvas only while near screen (debounced across fast scroll jumps), and pre-warms the chunk when idle. */
export default function Visual({
  className = "",
  ...scene
}: { className?: string } & Pick<SceneProps, "variant" | "icon">) {
  const [ref, near] = useNear<HTMLDivElement>("100px");
  const ok = useSyncExternalStore(subscribeNoop, canUseWebGL, () => false);
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const small = useMedia("(max-width: 767px)");

  useEffect(() => {
    if (!ok) return;
    const preload = () => {
      void import("./three/Scene");
    };
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(preload, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(preload, 400);
    return () => clearTimeout(id);
  }, [ok]);

  const fallback = <Fallback variant={scene.variant} icon={scene.icon} />;

  return (
    <div ref={ref} aria-hidden className={className}>
      {ok && near ? (
        <NearScene {...scene} fallback={fallback} reduced={reduced} small={small} />
      ) : (
        fallback
      )}
    </div>
  );
}
