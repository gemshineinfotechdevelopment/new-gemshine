"use client";

import {
  ArrowRight,
  Cloud,
  Crosshair,
  Network,
  Radar,
  ScanSearch,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useRef, type PointerEvent } from "react";
import {
  ensureGsapPlugins,
  gsap,
  GSAP_EASE,
  NO_REDUCED_MOTION_QUERY,
  useGSAP,
} from "@/lib/motion/gsap";
import {
  ServiceCardVisual,
  type ServiceVisualVariant,
} from "./services/ServiceCardVisuals";
import { Container, EyebrowBadge } from "./ui";

interface SecurityServiceCard {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  visual: ServiceVisualVariant;
  spanClass: string;
  layout?: "vertical" | "horizontal";
  badge?: string;
}

const securityServices: SecurityServiceCard[] = [
  {
    id: "network-security",
    title: "Network Security",
    description:
      "Hardening wired, wireless, and remote-access boundaries with firewall rule audits, unnecessary port closure, VLAN segmentation, and encrypted VPN reviews.",
    href: "/services/it-support-cyber-security-audit/#cybersecurity-audit",
    icon: Network,
    visual: "network",
    spanClass: "md:col-span-1 lg:col-span-7",
    badge: "Featured",
  },
  {
    id: "penetration-testing",
    title: "Penetration Testing",
    description:
      "Controlled inspection of exposed services, open ports, authentication flows, and web endpoints to identify exploitable paths before attackers can.",
    href: "/services/it-support-cyber-security-audit/#process",
    icon: Crosshair,
    visual: "pentest",
    spanClass: "md:col-span-1 lg:col-span-5",
  },
  {
    id: "vulnerability-assessment",
    title: "Vulnerability Assessment",
    description:
      "Systematic scanning across workstations, servers, and software inventories delivering severity-ranked findings and clear remediation steps.",
    href: "/services/it-support-cyber-security-audit/#deliverables",
    icon: ScanSearch,
    visual: "vulnerability",
    spanClass: "md:col-span-1 lg:col-span-4",
  },
  {
    id: "cloud-security",
    title: "Cloud Security",
    description:
      "Securing Microsoft 365, Google Workspace, and cloud infrastructure through role-based access control, MFA policies, and verified backup readiness.",
    href: "/services/it-support-cyber-security-audit/#it-support",
    icon: Cloud,
    visual: "cloud",
    spanClass: "md:col-span-1 lg:col-span-4",
  },
  {
    id: "security-auditing",
    title: "Security Auditing",
    description:
      "End-to-end cybersecurity posture reviews covering endpoints, password policies, and compliance readiness with practical executive reporting.",
    href: "/services/it-support-cyber-security-audit/",
    icon: ShieldCheck,
    visual: "audit",
    spanClass: "md:col-span-1 lg:col-span-4",
  },
  {
    id: "threat-detection",
    title: "Threat Detection",
    description:
      "Proactive defense against phishing, business email compromise, and unauthorized mailbox or endpoint activity through SPF, DKIM, DMARC verification, EDR checks, and ongoing monitoring.",
    href: "/services/it-support-cyber-security-audit/#cybersecurity-audit",
    icon: Radar,
    visual: "threat",
    spanClass: "md:col-span-1 lg:col-span-12",
    layout: "horizontal",
    badge: "Active Defense",
  },
];

function handlePointerMove(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--glow-x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--glow-y", `${e.clientY - rect.top}px`);
}

export default function Services() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!rootRef.current) return;
      ensureGsapPlugins();

      const mm = gsap.matchMedia(rootRef);

      mm.add(NO_REDUCED_MOTION_QUERY, () => {
        gsap.from("[data-services-head]", {
          y: 30,
          opacity: 0,
          duration: 0.65,
          ease: GSAP_EASE.enterprise,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-services-head]",
            start: "top 86%",
            once: true,
          },
        });

        gsap.from("[data-service-card]", {
          y: 44,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: GSAP_EASE.enterprise,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-services-grid]",
            start: "top 86%",
            once: true,
          },
        });

        gsap.from("[data-service-icon]", {
          scale: 0.72,
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
          delay: 0.1,
          ease: "back.out(1.6)",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-services-grid]",
            start: "top 86%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section
      id="services"
      ref={rootRef}
      aria-labelledby="services-title"
      className="relative overflow-hidden border-t border-white/10 bg-[#050B18] py-16 md:py-24 lg:py-28"
    >
      {/* Ambient section background glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute right-0 top-20 h-[440px] w-[440px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(18, 100, 245, 0.16), transparent 70%)",
          }}
        />
        <div
          className="absolute -left-24 bottom-16 h-[420px] w-[420px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(0, 200, 255, 0.10), transparent 70%)",
          }}
        />
      </div>

      <Container className="relative z-10">
        {/* Section Heading */}
        <div data-services-head className="max-w-3xl">
          <EyebrowBadge dot>WHAT WE DO</EyebrowBadge>
          <h2 id="services-title" className="h2 mt-4 text-white">
            Security Solutions Built for a Changing Digital World.
          </h2>
          <p className="lead mt-4 text-[#94A3B8]">
            Explore our cybersecurity capabilities designed to protect your business and
            strengthen your digital infrastructure.
          </p>
        </div>

        {/* Asymmetric Bento Grid (Desktop 12-col, Tablet 2-col, Mobile 1-col) */}
        <div
          data-services-grid
          className="mt-10 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-6"
        >
          {securityServices.map((service) => {
            const Icon = service.icon;
            const isHorizontal = service.layout === "horizontal";

            return (
              <div
                key={service.id}
                data-service-card
                className={`min-w-0 ${service.spanClass}`}
              >
                <article
                  onPointerMove={handlePointerMove}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0B1730] to-[#081226] p-4 transition-all duration-300 ease-out active:scale-[0.985] hover:-translate-y-[6px] hover:border-[#1264F5] hover:shadow-[0_22px_48px_-18px_rgba(18,100,245,0.45)] min-[375px]:p-6 md:p-7 ${
                    isHorizontal ? "lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-8" : ""
                  }`}
                >
                  {/* Subtle hover brightening gradient layer */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#101E35]/0 via-[#1264F5]/[0.06] to-[#00C8FF]/[0.05] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  {/* Desktop-only pointer-following radial glow (hidden on touch devices) */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [@media(pointer:coarse)]:hidden"
                    style={{
                      background:
                        "radial-gradient(360px circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(18, 100, 245, 0.16), transparent 65%)",
                    }}
                  />

                  {/* Visual Slot (top for vertical cards, right for wide horizontal card) */}
                  {!isHorizontal && (
                    <div className="relative z-10 mb-6">
                      <ServiceCardVisual variant={service.visual} />
                    </div>
                  )}

                  {/* Card Text & Link Column */}
                  <div className="relative z-10 flex h-full flex-col">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        data-service-icon
                        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-[#101E35] text-[#00C8FF] transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-3 group-hover:border-[#1264F5]/60"
                      >
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      {service.badge && (
                        <span className="rounded-full border border-[#00C8FF]/25 bg-[#050B18]/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#00C8FF]">
                          {service.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display mt-5 text-xl font-bold tracking-tight text-white md:text-2xl">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] md:text-[15px]">
                      {service.description}
                    </p>

                    <div className="mt-auto pt-6">
                      <Link
                        href={service.href}
                        className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#00C8FF] transition-colors duration-300 group-hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#00C8FF] after:absolute after:inset-0 after:z-0"
                      >
                        <span>Learn More</span>
                        <ArrowRight
                          aria-hidden
                          className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-[5px]"
                        />
                      </Link>
                    </div>
                  </div>

                  {isHorizontal && (
                    <div className="relative z-10 mt-6 lg:mt-0">
                      <ServiceCardVisual variant={service.visual} />
                    </div>
                  )}
                </article>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
