"use client";
import { useEffect, useRef, useState } from "react";

export function useMedia(query: string) {
  const [match, set] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => set(m.matches);
    on(); m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, [query]);
  return match;
}

let webgl: boolean | undefined;
export function canUseWebGL() {
  if (webgl !== undefined) return webgl;
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2");
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    webgl = !!gl && !nav.connection?.saveData && (nav.deviceMemory ?? 8) > 1;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch { webgl = false; }
  return webgl;
}

export function useNear<T extends Element>(margin = "200px") {
  const ref = useRef<T>(null);
  const [near, set] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => set(e.isIntersecting), { rootMargin: margin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [margin]);
  return [ref, near] as const;
}
