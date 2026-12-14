"use client";

import {
  ArrowRight,
  ArrowUp,
  ChevronDown,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import logoImg from "@/assets/logo.webp";
import {
  ensureGsapPlugins,
  gsap,
  GSAP_EASE,
  NO_REDUCED_MOTION_QUERY,
  useGSAP,
} from "@/lib/motion/gsap";
import { fullAddress, site } from "@/lib/site";
import { useSmoothScroll } from "./animation";
import { Container } from "./ui";

const companyLinks = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/#about" },
  { label: "Careers", href: "/careers/" },
  { label: "Projects", href: "/projects/" },
  { label: "Contact Us", href: "/#contact" },
] as const;

const serviceLinks = [
  { label: "Web Development", href: "/services/web-development/" },
  { label: "Mobile App Development", href: "/services/mobile-app-development/" },
  { label: "Cybersecurity Services", href: "/services/it-support-cyber-security-audit/" },
  { label: "Cloud Solutions", href: "/services/it-support-cyber-security-audit/#it-support" },
  { label: "Software Development", href: "/services/web-development/#custom-and-maintenance" },
] as const;

const socials = [
  { label: "LinkedIn", url: site.social.linkedin, Icon: FaLinkedinIn },
  { label: "Instagram", url: site.social.instagram, Icon: FaInstagram },
  { label: "Facebook", url: site.social.facebook, Icon: FaFacebookF },
] as const;

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group relative inline-flex min-h-9 items-center gap-2 text-sm font-medium text-[#94A3B8] transition-colors duration-300 hover:text-[#00C8FF] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#00C8FF]"
    >
      <span className="relative py-0.5 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#00C8FF] after:transition-transform after:duration-300 group-hover:after:scale-x-100">
        {label}
      </span>
      <ArrowRight
        aria-hidden
        className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
      />
    </Link>
  );
}

export default function Footer() {
  const rootRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  const [openGroups, setOpenGroups] = useState<{ company: boolean; services: boolean }>({
    company: true,
    services: true,
  });

  useGSAP(
    () => {
      if (!rootRef.current) return;
      ensureGsapPlugins();

      const mm = gsap.matchMedia(rootRef);

      mm.add(NO_REDUCED_MOTION_QUERY, () => {
        gsap.from("[data-footer-col]", {
          y: 26,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: GSAP_EASE.enterprise,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 88%",
            once: true,
          },
        });

        gsap.from("[data-footer-social]", {
          scale: 0.68,
          opacity: 0,
          duration: 0.45,
          stagger: 0.07,
          delay: 0.15,
          ease: "back.out(1.6)",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 88%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    site.mapQuery,
  )}`;

  const handleBackToTop = () => {
    scrollTo(0, { offset: 0 });
  };

  return (
    <footer
      ref={rootRef}
      className="relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#050B18] to-[#030712] pt-14 md:pt-16"
    >
      {/* Subtle top ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-52 w-[640px] -translate-x-1/2 rounded-full"
        style={{
          background: "radial-gradient(ellipse, rgba(18, 100, 245, 0.14), transparent 72%)",
        }}
      />

      <Container className="relative z-10">
        {/* 4-Column Desktop / 2-Column Tablet / Single-Column Mobile */}
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_0.95fr_1.15fr] lg:gap-10">
          {/* COLUMN 1 – COMPANY */}
          <div data-footer-col className="min-w-0">
            <Link href="/#home" className="inline-flex items-center gap-3.5">
              <Image
                src={logoImg}
                alt="GEMSHINE INFOTECH logo"
                width={517}
                height={435}
                sizes="48px"
                className="h-11 w-auto shrink-0 sm:h-12"
              />
              <div>
                <p className="font-display text-base font-bold tracking-[0.08em] text-white">
                  {site.name}
                </p>
                <p className="text-xs font-medium text-[#00C8FF]">{site.positioning}</p>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              {site.tagline} Providing cybersecurity audits, IT infrastructure support, web
              engineering, and mobile app solutions.
            </p>

            <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Social media">
              {socials.map(({ label, url, Icon }) => (
                <li key={label} data-footer-social>
                  {url ? (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-[#0B1730] text-[#94A3B8] transition-all duration-300 hover:scale-110 hover:border-[#00C8FF]/60 hover:bg-[#1264F5] hover:text-white hover:shadow-[0_0_20px_-4px_rgba(0,200,255,0.5)]"
                    >
                      <Icon aria-hidden />
                    </a>
                  ) : (
                    <span
                      role="img"
                      aria-label={`${label} profile link coming soon`}
                      title={`${label}: link coming soon`}
                      className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-[#0B1730]/50 text-[#94A3B8]"
                    >
                      <Icon aria-hidden />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 2 – COMPANY LINKS */}
          <nav aria-label="Company links" data-footer-col className="min-w-0">
            <h3 className="hidden font-display text-xs font-bold uppercase tracking-[0.15em] text-white md:block">
              Company
            </h3>
            <button
              type="button"
              onClick={() => setOpenGroups((p) => ({ ...p, company: !p.company }))}
              aria-expanded={openGroups.company}
              className="flex min-h-11 w-full items-center justify-between py-1.5 text-left md:hidden"
            >
              <span className="font-display text-xs font-bold uppercase tracking-[0.15em] text-white">
                Company
              </span>
              <ChevronDown
                aria-hidden
                className={`h-4 w-4 text-[#94A3B8] transition-transform duration-200 ${
                  openGroups.company ? "rotate-180 text-[#00C8FF]" : ""
                }`}
              />
            </button>

            <ul
              className={`mt-4 space-y-1.5 ${
                openGroups.company ? "block" : "hidden md:block"
              }`}
            >
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink href={link.href} label={link.label} />
                </li>
              ))}
            </ul>
          </nav>

          {/* COLUMN 3 – SERVICES */}
          <nav aria-label="Services links" data-footer-col className="min-w-0">
            <h3 className="hidden font-display text-xs font-bold uppercase tracking-[0.15em] text-white md:block">
              Services
            </h3>
            <button
              type="button"
              onClick={() => setOpenGroups((p) => ({ ...p, services: !p.services }))}
              aria-expanded={openGroups.services}
              className="flex min-h-11 w-full items-center justify-between py-1.5 text-left md:hidden"
            >
              <span className="font-display text-xs font-bold uppercase tracking-[0.15em] text-white">
                Services
              </span>
              <ChevronDown
                aria-hidden
                className={`h-4 w-4 text-[#94A3B8] transition-transform duration-200 ${
                  openGroups.services ? "rotate-180 text-[#00C8FF]" : ""
                }`}
              />
            </button>

            <ul
              className={`mt-4 space-y-1.5 ${
                openGroups.services ? "block" : "hidden md:block"
              }`}
            >
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink href={link.href} label={link.label} />
                </li>
              ))}
            </ul>
          </nav>

          {/* COLUMN 4 – CONTACT */}
          <div data-footer-col className="min-w-0">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.15em] text-white">
              Contact
            </h3>

            <address className="mt-4 space-y-3.5 text-sm not-italic text-[#94A3B8]">
              <a
                href={`mailto:${site.email}`}
                className="group flex items-center gap-3 transition-colors duration-300 hover:text-[#00C8FF]"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-[#0B1730] text-[#00C8FF] transition-colors group-hover:border-[#00C8FF]/50">
                  <Mail className="h-4 w-4" aria-hidden />
                </span>
                <span className="break-all">{site.email}</span>
              </a>

              <a
                href={site.phoneHref}
                className="group flex items-center gap-3 transition-colors duration-300 hover:text-[#00C8FF]"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-[#0B1730] text-[#00C8FF] transition-colors group-hover:border-[#00C8FF]/50">
                  <Phone className="h-4 w-4" aria-hidden />
                </span>
                <span>{site.phone}</span>
              </a>

              <p className="flex items-start gap-3 leading-relaxed">
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-[#0B1730] text-[#00C8FF]">
                  <MapPin className="h-4 w-4" aria-hidden />
                </span>
                <span>{fullAddress}</span>
              </p>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-9 items-center gap-2 pt-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#00C8FF] transition-colors hover:text-white"
              >
                <span>View on Google Maps</span>
                <ExternalLink
                  aria-hidden
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-[#94A3B8] sm:flex-row sm:text-sm">
          <p className="text-center sm:text-left">
            &copy; 2026 {site.name}. All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link
              href="/privacy/"
              className="transition-colors duration-300 hover:text-[#00C8FF]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms/"
              className="transition-colors duration-300 hover:text-[#00C8FF]"
            >
              Terms &amp; Conditions
            </Link>

            <button
              type="button"
              onClick={handleBackToTop}
              className="group inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-[#0B1730] px-3.5 py-1.5 text-xs font-semibold text-white transition-all duration-300 hover:border-[#00C8FF]/60 hover:bg-[#1264F5]/20 hover:text-[#00C8FF]"
            >
              <span>Back to Top</span>
              <ArrowUp
                aria-hidden
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-1"
              />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
