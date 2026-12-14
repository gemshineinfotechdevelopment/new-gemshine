"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import {
  ensureGsapPlugins,
  gsap,
  REDUCED_MOTION_QUERY,
  ScrollTrigger,
} from "@/lib/motion/gsap";

type ScrollTarget = string | number | HTMLElement;

interface SmoothScrollContextValue {
  scrollTo: (target: ScrollTarget, options?: { offset?: number; immediate?: boolean }) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

/**
 * Integrates Lenis smooth scrolling with GSAP ScrollTrigger.
 * Automatically disables smooth interpolation when prefers-reduced-motion is enabled.
 */
export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    ensureGsapPlugins();

    const reducedMq = window.matchMedia(REDUCED_MOTION_QUERY);
    const coarseMq = window.matchMedia("(pointer: coarse)");
    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    const teardown = () => {
      if (rafCallback) {
        gsap.ticker.remove(rafCallback);
        rafCallback = null;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
      lenisRef.current = null;
    };

    const setup = () => {
      teardown();
      // Preserve native mobile inertial scrolling on coarse/touch pointers & respect reduced motion
      if (reducedMq.matches || coarseMq.matches) return;

      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        syncTouch: false,
      });

      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);

      rafCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    };

    setup();
    reducedMq.addEventListener("change", setup);
    coarseMq.addEventListener("change", setup);

    return () => {
      reducedMq.removeEventListener("change", setup);
      coarseMq.removeEventListener("change", setup);
      teardown();
    };
  }, []);

  // Refresh ScrollTrigger measurements cleanly after route changes
  useEffect(() => {
    ensureGsapPlugins();
    let timer: ReturnType<typeof setTimeout> | null = null;
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      timer = setTimeout(() => ScrollTrigger.refresh(), 140);
    });
    return () => {
      cancelAnimationFrame(id);
      if (timer) clearTimeout(timer);
    };
  }, [pathname]);

  const scrollTo = useCallback(
    (target: ScrollTarget, options?: { offset?: number; immediate?: boolean }) => {
      const offset = options?.offset ?? -76;
      const immediate = options?.immediate ?? false;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset, immediate });
        return;
      }

      if (typeof target === "number") {
        window.scrollTo({ top: target + offset, behavior: immediate ? "auto" : "smooth" });
        return;
      }

      const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
      if (!el) return;

      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY + offset);
      window.scrollTo({ top, behavior: immediate ? "auto" : "smooth" });
    },
    [],
  );

  const value = useMemo(() => ({ scrollTo }), [scrollTo]);

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>;
}
