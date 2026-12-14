"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef, type MouseEvent } from "react";
import {
  ensureGsapPlugins,
  gsap,
  GSAP_EASE,
  NO_REDUCED_MOTION_QUERY,
  useGSAP,
} from "@/lib/motion/gsap";
import { megaMenus, type NavDropdownKey } from "@/lib/navigation";
import { NavIcon } from "./NavIcon";

export interface DesktopMegaMenuProps {
  activeKey: NavDropdownKey | null;
  onMouseEnterPanel: () => void;
  onMouseLeavePanel: () => void;
  onNavigate: (href: string, e: MouseEvent<HTMLAnchorElement>) => void;
  onClose: () => void;
}

function MegaMenuPanel({
  menuKey,
  onMouseEnterPanel,
  onMouseLeavePanel,
  onNavigate,
  onClose,
}: {
  menuKey: NavDropdownKey;
  onMouseEnterPanel: () => void;
  onMouseLeavePanel: () => void;
  onNavigate: (href: string, e: MouseEvent<HTMLAnchorElement>) => void;
  onClose: () => void;
}) {
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const config = megaMenus[menuKey];
  const hasFeatured = Boolean(config.featured);
  const gridColsClass = hasFeatured
    ? "lg:grid-cols-[1fr_1fr_0.92fr]"
    : "lg:grid-cols-2";

  // Open animation: opacity 0->1, y -12->0, duration 0.35s, ease power3.out, stagger 0.05s
  useGSAP(
    () => {
      if (!panelRef.current) return;
      ensureGsapPlugins();

      const mm = gsap.matchMedia(panelRef);
      mm.add(NO_REDUCED_MOTION_QUERY, () => {
        gsap.fromTo(
          panelRef.current,
          { opacity: 0, y: -12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.35,
            ease: GSAP_EASE.enterprise,
            clearProps: "transform,opacity",
          },
        );

        const items = gsap.utils.toArray<HTMLElement>("[data-mega-item]");
        if (items.length > 0) {
          gsap.fromTo(
            items,
            { opacity: 0, y: -8 },
            {
              opacity: 1,
              y: 0,
              duration: 0.28,
              stagger: 0.05,
              ease: GSAP_EASE.enterprise,
              clearProps: "transform,opacity",
            },
          );
        }
      });

      return () => mm.revert();
    },
    { scope: panelRef },
  );

  return (
    <motion.div
      key={menuKey}
      exit={
        reduced
          ? { opacity: 0, transition: { duration: 0.01 } }
          : { opacity: 0, y: -8, transition: { duration: 0.2, ease: "easeIn" } }
      }
      className="absolute inset-x-0 top-full z-40 hidden lg:block"
    >
      <div
        id={`mega-menu-${config.key}`}
        ref={panelRef}
        role="region"
        aria-label={`${config.label} navigation menu`}
        onMouseEnter={onMouseEnterPanel}
        onMouseLeave={onMouseLeavePanel}
        className="border-b border-white/10 bg-[#071124]/98 shadow-[0_28px_64px_-16px_rgba(5,11,24,0.92),0_12px_32px_-12px_rgba(18,100,245,0.22)] backdrop-blur-[18px]"
      >
        <div
          aria-hidden
          className="pointer-events-none h-px w-full bg-gradient-to-r from-transparent via-[#00C8FF]/45 to-transparent"
        />

        <div className="mx-auto w-full max-w-[1440px] px-4 py-8 md:px-8 lg:px-12">
          <div className={`grid gap-8 ${gridColsClass}`}>
            {config.columns.map((col) => (
              <div key={col.heading} className="min-w-0">
                <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-[#00C8FF]">
                  {col.heading}
                </p>
                <ul className="space-y-2">
                  {col.items.map((item) => (
                    <li key={item.title} data-mega-item>
                      <Link
                        href={item.href}
                        onClick={(e) => {
                          onNavigate(item.href, e);
                          onClose();
                        }}
                        className="group flex items-start gap-3.5 rounded-xl border border-transparent p-3 transition-colors duration-200 hover:border-white/10 hover:bg-[#101E35] focus-visible:border-[#00C8FF]/60 focus-visible:bg-[#101E35]"
                      >
                        <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 bg-[#0B1730] text-[#00C8FF] transition-colors duration-200 group-hover:border-[#00C8FF]/40 group-hover:bg-[#1264F5]/20 group-hover:text-white">
                          <NavIcon name={item.icon} className="h-5 w-5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-2">
                            <span className="font-display text-sm font-semibold text-white transition-colors group-hover:text-[#00C8FF]">
                              {item.title}
                            </span>
                            {item.badge && (
                              <span className="rounded-full border border-[#00C8FF]/30 bg-[#0B1730] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#00C8FF]">
                                {item.badge}
                              </span>
                            )}
                          </span>
                          <span className="mt-1 block text-xs leading-relaxed text-[#94A3B8]">
                            {item.description}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {config.featured && (
              <div
                data-mega-item
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#101E35] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              >
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#00C8FF]/30 bg-[#0B1730] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#00C8FF]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00C8FF] shadow-[0_0_8px_#00C8FF]" />
                    {config.featured.eyebrow}
                  </span>
                  <h3 className="font-display mt-4 text-lg font-bold leading-snug text-white">
                    {config.featured.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                    {config.featured.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
                  <Link
                    href={config.featured.href}
                    onClick={(e) => {
                      onNavigate(config.featured!.href, e);
                      onClose();
                    }}
                    className="group inline-flex items-center gap-2 rounded-lg bg-[#1264F5] px-4 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#00C8FF] hover:text-[#050B18]"
                  >
                    <span>{config.featured.ctaLabel}</span>
                    <ArrowRight
                      aria-hidden
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Link>

                  {config.featured.secondaryHref && config.featured.secondaryLabel && (
                    <Link
                      href={config.featured.secondaryHref}
                      onClick={(e) => {
                        onNavigate(config.featured!.secondaryHref!, e);
                        onClose();
                      }}
                      className="text-xs font-semibold text-[#00C8FF] transition-colors hover:text-white hover:underline"
                    >
                      {config.featured.secondaryLabel}
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function DesktopMegaMenu({
  activeKey,
  onMouseEnterPanel,
  onMouseLeavePanel,
  onNavigate,
  onClose,
}: DesktopMegaMenuProps) {
  return (
    <AnimatePresence mode="wait">
      {activeKey && (
        <MegaMenuPanel
          key={activeKey}
          menuKey={activeKey}
          onMouseEnterPanel={onMouseEnterPanel}
          onMouseLeavePanel={onMouseLeavePanel}
          onNavigate={onNavigate}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}
