"use client";

import { useEffect, useRef } from "react";

/** Soft pointer-tracking ambient illumination (disabled on touch devices & reduced-motion). */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
      return;
    }

    const move = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      el.style.opacity = "1";
      el.style.transform = `translate3d(${e.clientX - 220}px, ${e.clientY - 220}px, 0)`;
    };

    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-30 h-[440px] w-[440px] rounded-full opacity-0 mix-blend-screen will-change-transform"
      style={{ background: "radial-gradient(circle, rgba(18, 100, 245, 0.12), transparent 65%)" }}
    />
  );
}
