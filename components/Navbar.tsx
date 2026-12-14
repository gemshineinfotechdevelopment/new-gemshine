"use client";

import { ChevronDown, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import logoImg from "@/assets/logo.webp";
import { gsap, GSAP_EASE, NO_REDUCED_MOTION_QUERY, useGSAP } from "@/lib/motion/gsap";
import { topNavItems, type NavDropdownKey } from "@/lib/navigation";
import { site } from "@/lib/site";
import { useSmoothScroll } from "./animation";
import { DesktopMegaMenu } from "./navbar/DesktopMegaMenu";
import { MobileNavDrawer } from "./navbar/MobileNavDrawer";
import { QuoteButton } from "./navbar/QuoteButton";

const SCROLL_THRESHOLD = 60;
const HOVER_CLOSE_DELAY_MS = 170;

export default function Navbar() {
  const pathname = usePathname();
  const { scrollTo } = useSmoothScroll();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpenState, setMobileOpenState] = useState<{ open: boolean; path: string }>({
    open: false,
    path: pathname,
  });
  const [openMenuState, setOpenMenuState] = useState<{
    key: NavDropdownKey | null;
    path: string;
  }>({ key: null, path: pathname });
  const [active, setActive] = useState("home");

  const mobileOpen = mobileOpenState.open && mobileOpenState.path === pathname;
  const openMenu = openMenuState.path === pathname ? openMenuState.key : null;

  const setMobileOpen = useCallback(
    (next: boolean) => setMobileOpenState({ open: next, path: pathname }),
    [pathname],
  );
  const setOpenMenu = useCallback(
    (next: NavDropdownKey | null | ((prev: NavDropdownKey | null) => NavDropdownKey | null)) => {
      setOpenMenuState((prev) => {
        const currentKey = prev.path === pathname ? prev.key : null;
        const resolved = typeof next === "function" ? next(currentKey) : next;
        return { key: resolved, path: pathname };
      });
    },
    [pathname],
  );

  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, HOVER_CLOSE_DELAY_MS);
  }, [clearCloseTimer, setOpenMenu]);

  const closeMegaMenu = useCallback(() => {
    clearCloseTimer();
    setOpenMenu(null);
  }, [clearCloseTimer, setOpenMenu]);

  // Clean up hover-intent timer on unmount
  useEffect(() => () => clearCloseTimer(), [clearCloseTimer]);

  // Subtle initial fade-down entrance for Navbar without layout shift
  useGSAP(
    () => {
      if (!headerRef.current) return;
      const mm = gsap.matchMedia(headerRef);
      mm.add(NO_REDUCED_MOTION_QUERY, () => {
        gsap.from(headerRef.current, {
          y: -14,
          opacity: 0,
          duration: 0.55,
          delay: 0.12,
          ease: GSAP_EASE.enterprise,
          clearProps: "transform,opacity",
        });
      });
      return () => mm.revert();
    },
    { scope: headerRef },
  );

  // Track scroll (> 60px) and active section highlight
  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const nextScrolled = window.scrollY > SCROLL_THRESHOLD;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      if (pathname?.startsWith("/services")) {
        setActive("services");
        return;
      }
      if (pathname?.startsWith("/projects")) {
        setActive("projects");
        return;
      }
      if (pathname && pathname !== "/") {
        setActive("");
        return;
      }

      let current = "home";
      const threshold = window.innerHeight * 0.4;
      for (const item of topNavItems) {
        if (!item.anchorId) continue;
        const el = document.getElementById(item.anchorId);
        if (el && el.getBoundingClientRect().top < threshold) {
          current = item.id;
        }
      }
      setActive((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  useEffect(() => {
    if (!openMenu) return;

    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        closeMegaMenu();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMegaMenu();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu, closeMegaMenu]);

  const handleNavigate = useCallback(
    (href: string, e: MouseEvent<HTMLAnchorElement>, fallbackAnchorId?: string) => {
      setMobileOpen(false);
      closeMegaMenu();

      const hashIndex = href.indexOf("#");
      if (hashIndex === -1) return;

      const pathPart = href.slice(0, hashIndex) || "/";
      if (pathPart !== pathname) return;

      const targetId = href.slice(hashIndex + 1);
      const el =
        document.getElementById(targetId) ??
        (fallbackAnchorId ? document.getElementById(fallbackAnchorId) : null);

      if (!el) return;

      e.preventDefault();
      setActive(targetId);
      scrollTo(el, { offset: -72 });
      history.replaceState(null, "", `/#${el.id}`);
    },
    [pathname, scrollTo, closeMegaMenu, setMobileOpen],
  );

  const hasSolidChrome = scrolled || openMenu !== null;

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={scheduleClose}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter,box-shadow] duration-300 ease-out ${
          hasSolidChrome
            ? "border-white/10 bg-[rgba(5,11,24,0.88)] shadow-[0_14px_40px_-14px_rgba(5,11,24,0.85)] backdrop-blur-[18px]"
            : "border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className={`mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2 px-3.5 transition-[height] duration-300 ease-out min-[375px]:gap-3 min-[375px]:px-4 min-[481px]:px-6 md:px-8 lg:gap-4 lg:px-7 xl:px-12 ${
            scrolled ? "h-[62px] md:h-[68px]" : "h-[72px] md:h-[84px]"
          }`}
        >
          {/* Left: Brand Logo -> Homepage */}
          <Link
            href="/#home"
            onClick={(e) => handleNavigate("/#home", e)}
            className="group flex min-w-0 shrink items-center gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00C8FF] sm:gap-2.5 lg:shrink-0"
          >
            <Image
              src={logoImg}
              alt="GEMSHINE INFOTECH logo"
              width={517}
              height={435}
              priority
              sizes="44px"
              className="h-7 w-auto shrink-0 transition-transform duration-300 group-hover:scale-105 min-[375px]:h-8 sm:h-9"
            />
            <span className="font-display truncate text-xs font-bold tracking-[0.04em] text-white min-[375px]:text-[13.5px] min-[375px]:tracking-[0.06em] sm:text-[15px] sm:tracking-[0.08em] lg:text-[13px] lg:tracking-[0.06em] xl:text-base xl:tracking-[0.11em]">
              {site.name}
            </span>
          </Link>

          {/* Center: Desktop Links & Mega Menu Triggers */}
          <ul className="hidden items-center gap-0.5 lg:flex xl:gap-4 2xl:gap-7">
            {topNavItems.map((item) => {
              const isDropdownOpen = item.dropdownKey && openMenu === item.dropdownKey;
              const isActive =
                active === item.id ||
                (item.anchorId && active === item.anchorId) ||
                isDropdownOpen;

              if (item.dropdownKey) {
                const key = item.dropdownKey;
                return (
                  <li
                    key={item.id}
                    onMouseEnter={() => {
                      clearCloseTimer();
                      setOpenMenu(key);
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={openMenu === key}
                      aria-controls={`mega-menu-${key}`}
                      aria-haspopup="true"
                      onClick={() => {
                        clearCloseTimer();
                        setOpenMenu((prev) => (prev === key ? null : key));
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "ArrowDown" && openMenu !== key) {
                          e.preventDefault();
                          setOpenMenu(key);
                        }
                      }}
                      className={`group relative inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-2 text-[12.5px] font-medium transition-colors duration-200 xl:px-2.5 xl:text-sm ${
                        isActive ? "text-[#00C8FF]" : "text-white hover:text-[#00C8FF]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        aria-hidden
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          openMenu === key
                            ? "rotate-180 text-[#00C8FF]"
                            : "text-white/75 group-hover:text-[#00C8FF]"
                        }`}
                      />
                      <span
                        aria-hidden
                        className={`absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#1264F5] via-[#00C8FF] to-[#1264F5] transition-opacity duration-200 ${
                          isActive ? "opacity-100" : "opacity-0"
                        }`}
                      />
                    </button>
                  </li>
                );
              }

              return (
                <li key={item.id} onMouseEnter={closeMegaMenu}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleNavigate(item.href, e, item.fallbackAnchorId)}
                    aria-current={active === item.id ? "location" : undefined}
                    className={`relative inline-flex whitespace-nowrap rounded-md px-1.5 py-2 text-[12.5px] font-medium transition-colors duration-200 xl:px-2.5 xl:text-sm ${
                      active === item.id
                        ? "text-[#00C8FF]"
                        : "text-white hover:text-[#00C8FF]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden
                      className={`absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#1264F5] via-[#00C8FF] to-[#1264F5] transition-opacity duration-200 ${
                        active === item.id ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right: Get a Quote CTA + Mobile Menu Button */}
          <div className="flex shrink-0 items-center gap-3">
            <div className="hidden lg:block" onMouseEnter={closeMegaMenu}>
              <QuoteButton
                href="/#contact"
                compact={scrolled}
                onClick={(e) => handleNavigate("/#contact", e)}
              />
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label="Open navigation menu"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-white/15 bg-[#0B1730]/75 text-white transition-colors hover:border-[#00C8FF]/60 hover:text-[#00C8FF] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </nav>

        {/* Full-Width Desktop Interactive Mega Menu */}
        <DesktopMegaMenu
          activeKey={openMenu}
          onMouseEnterPanel={clearCloseTimer}
          onMouseLeavePanel={scheduleClose}
          onNavigate={handleNavigate}
          onClose={closeMegaMenu}
        />
      </header>

      {/* Full-Screen Mobile & Tablet Navigation Drawer */}
      <MobileNavDrawer
        open={mobileOpen}
        activeSection={active}
        onClose={() => setMobileOpen(false)}
        onNavigate={handleNavigate}
      />
    </>
  );
}
