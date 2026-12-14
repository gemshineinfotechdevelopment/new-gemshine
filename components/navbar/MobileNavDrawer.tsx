"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type MouseEvent } from "react";
import logoImg from "@/assets/logo.webp";
import { EASE_ENTERPRISE } from "@/lib/motion/framer";
import { megaMenus, topNavItems, type NavDropdownKey } from "@/lib/navigation";
import { site } from "@/lib/site";
import { NavIcon } from "./NavIcon";
import { QuoteButton } from "./QuoteButton";

export interface MobileNavDrawerProps {
  open: boolean;
  activeSection: string;
  onClose: () => void;
  onNavigate: (
    href: string,
    e: MouseEvent<HTMLAnchorElement>,
    fallbackAnchorId?: string,
  ) => void;
}

/**
 * Full-screen mobile & tablet navigation overlay (< 1024px):
 * - Disables body scroll while open
 * - Closes on Escape key, resize >= 1024px, close button, or link click
 * - Staggered navigation links with expandable accordions for Services, Solutions, Resources
 */
export function MobileNavDrawer({
  open,
  activeSection,
  onClose,
  onNavigate,
}: MobileNavDrawerProps) {
  const reduced = useReducedMotion();
  const [expanded, setExpanded] = useState<NavDropdownKey | null>("services");

  useEffect(() => {
    if (!open) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const desktopMq = window.matchMedia("(min-width: 1024px)");
    const onBreakpointChange = () => {
      if (desktopMq.matches) onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    desktopMq.addEventListener("change", onBreakpointChange);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
      desktopMq.removeEventListener("change", onBreakpointChange);
    };
  }, [open, onClose]);

  const toggleAccordion = (key: NavDropdownKey) => {
    setExpanded((prev) => (prev === key ? null : key));
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          data-lenis-prevent
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
          transition={{ duration: reduced ? 0.01 : 0.28, ease: EASE_ENTERPRISE }}
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-[#050B18]/98 backdrop-blur-xl lg:hidden"
        >
          {/* Top Bar inside full-screen overlay */}
          <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-white/10 px-3.5 min-[375px]:px-4 min-[481px]:px-6 md:px-8">
            <Link
              href="/#home"
              onClick={(e) => {
                onNavigate("/#home", e);
                onClose();
              }}
              className="flex min-w-0 items-center gap-2.5"
            >
              <Image
                src={logoImg}
                alt="GEMSHINE INFOTECH logo"
                width={517}
                height={435}
                sizes="38px"
                className="h-8 w-auto shrink-0"
              />
              <span className="font-display truncate text-sm font-bold tracking-[0.08em] text-white">
                {site.name}
              </span>
            </Link>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-white/15 bg-[#0B1730] text-white transition-colors hover:border-[#00C8FF]/60 hover:text-[#00C8FF]"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>

          {/* Navigation Links + Accordions */}
          <nav aria-label="Mobile menu" className="flex-1 px-3.5 py-5 min-[375px]:px-4 min-[481px]:px-6 md:px-8 md:py-6">
            <ul className="space-y-2">
              {topNavItems.map((item, idx) => {
                const isActive =
                  activeSection === item.id ||
                  (item.anchorId && activeSection === item.anchorId);

                if (item.dropdownKey) {
                  const key = item.dropdownKey;
                  const menu = megaMenus[key];
                  const isOpen = expanded === key;

                  return (
                    <motion.li
                      key={item.id}
                      initial={reduced ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: reduced ? 0.01 : 0.28,
                        delay: reduced ? 0 : idx * 0.04,
                        ease: EASE_ENTERPRISE,
                      }}
                      className="rounded-xl border border-white/10 bg-[#0B1730]/65"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`mobile-accordion-${key}`}
                        onClick={() => toggleAccordion(key)}
                        className={`flex min-h-[54px] w-full items-center justify-between px-4 py-3 text-left font-display text-base font-semibold transition-colors ${
                          isOpen || isActive ? "text-[#00C8FF]" : "text-white"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          aria-hidden
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[#00C8FF]" : "text-[#94A3B8]"
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`mobile-accordion-${key}`}
                            initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                            transition={{ duration: reduced ? 0.01 : 0.24, ease: EASE_ENTERPRISE }}
                            className="overflow-hidden border-t border-white/10"
                          >
                            <div className="space-y-4 px-4 py-4">
                              {menu.columns.map((col) => (
                                <div key={col.heading}>
                                  <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#00C8FF]">
                                    {col.heading}
                                  </p>
                                  <ul className="space-y-1.5">
                                    {col.items.map((link) => (
                                      <li key={link.title}>
                                        <Link
                                          href={link.href}
                                          onClick={(e) => {
                                            onNavigate(link.href, e);
                                            onClose();
                                          }}
                                          className="flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-[#101E35]"
                                        >
                                          <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-md border border-white/10 bg-[#101E35] text-[#00C8FF]">
                                            <NavIcon name={link.icon} className="h-4 w-4" />
                                          </span>
                                          <span className="min-w-0">
                                            <span className="block text-sm font-semibold text-white">
                                              {link.title}
                                            </span>
                                            <span className="mt-0.5 block text-xs leading-relaxed text-[#94A3B8]">
                                              {link.description}
                                            </span>
                                          </span>
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  );
                }

                return (
                  <motion.li
                    key={item.id}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: reduced ? 0.01 : 0.28,
                      delay: reduced ? 0 : idx * 0.04,
                      ease: EASE_ENTERPRISE,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={(e) => {
                        onNavigate(item.href, e, item.fallbackAnchorId);
                        onClose();
                      }}
                      aria-current={isActive ? "location" : undefined}
                      className={`font-display flex min-h-[54px] items-center justify-between rounded-xl border px-4 py-3 text-base font-semibold transition-colors ${
                        isActive
                          ? "border-[#00C8FF]/45 bg-[#101E35] text-[#00C8FF]"
                          : "border-white/10 bg-[#0B1730]/45 text-white hover:border-white/20 hover:bg-[#101E35]"
                      }`}
                    >
                      <span>{item.label}</span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-6 border-t border-white/10 pt-6">
              <QuoteButton
                href="/#contact"
                fullWidth
                onClick={(e) => {
                  onNavigate("/#contact", e);
                  onClose();
                }}
              />
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
