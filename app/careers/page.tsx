import { ArrowRight, Briefcase, Mail, MapPin, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import ogImg from "@/assets/og.png";
import { FadeInSection, StaggerGroup, StaggerItem, TextReveal } from "@/components/animation";
import { Container, EyebrowBadge } from "@/components/ui";
import { site } from "@/lib/site";

const title = "Careers";
const description =
  "Explore engineering, cybersecurity, and technology career opportunities with GEMSHINE INFOTECH in Sivakasi, Tamil Nadu.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "./" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "./",
    siteName: site.name,
    title: `${title} | ${site.name}`,
    description,
    locale: "en_IN",
    images: [{ url: ogImg.src, width: 1200, height: 630, alt: `${title} | ${site.name}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${site.name}`,
    description,
    images: [ogImg.src],
  },
};

const disciplines = [
  {
    title: "Cybersecurity & IT Infrastructure",
    detail:
      "Network security auditing, endpoint hardening, system administration, and email authentication defense.",
  },
  {
    title: "Web & Full-Stack Engineering",
    detail:
      "Modern React, Next.js, TypeScript, e-commerce storefronts, and custom web portals built for speed and security.",
  },
  {
    title: "Mobile App Development",
    detail:
      "Cross-platform Android and iOS development using React Native / Flutter with secure API integration.",
  },
  {
    title: "Digital Growth & SEO",
    detail:
      "Search optimization, brand identity systems, and structured online presence management.",
  },
] as const;

export default function CareersPage() {
  return (
    <main id="main" className="relative overflow-hidden bg-[#050B18] pb-16 pt-24 sm:pb-20 sm:pt-28 md:pb-28 md:pt-36">
      <Container>
        <FadeInSection className="max-w-3xl">
          <EyebrowBadge dot>CAREERS AT GEMSHINE INFOTECH</EyebrowBadge>
          <TextReveal as="h1" scrollTriggered={false} delay={0.08} className="display-1 mt-5 text-white">
            Build Secure Systems With Us.
          </TextReveal>
          <p className="lead mt-5 text-[#94A3B8]">
            Based in {site.address.city}, {site.address.region}, we work across cybersecurity
            auditing, IT infrastructure, web platforms, and mobile engineering. If you care about
            clean code, practical security, and reliable delivery, we&apos;d like to hear from you.
          </p>
        </FadeInSection>

        <StaggerGroup stagger={0.09} className="mt-12 grid gap-6 md:grid-cols-2">
          {disciplines.map((item) => (
            <StaggerItem
              key={item.title}
              className="rounded-2xl border border-white/10 bg-[#0B1730]/75 p-4 min-[375px]:p-6 md:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-[#00C8FF]/30 bg-[#101E35] text-[#00C8FF]">
                  <ShieldCheck className="h-4 w-4" aria-hidden />
                </span>
                <h2 className="font-display text-lg font-bold text-white">{item.title}</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">{item.detail}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <FadeInSection variant="scale" delay={0.08} className="mt-10 rounded-2xl border border-white/10 bg-[#101E35] p-4 min-[375px]:p-6 md:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#00C8FF]">
                <Briefcase className="h-4 w-4" aria-hidden />
                <span>Open Applications</span>
              </div>
              <h2 className="h3 mt-2 text-white">Share Your Profile or Portfolio</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                Send your resume, GitHub/portfolio links, and area of interest directly to our team
                at{" "}
                <a href={`mailto:${site.email}`} className="text-[#00C8FF] underline">
                  {site.email}
                </a>{" "}
                or reach out through our contact form.
              </p>
              <p className="mt-3 inline-flex items-center gap-2 text-xs text-[#94A3B8]">
                <MapPin className="h-3.5 w-3.5 text-[#00C8FF]" aria-hidden />
                <span>
                  {site.address.city}, {site.address.region}, {site.address.country}
                </span>
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent("Career Application - GEMSHINE INFOTECH")}`}
                className="btn btn-primary w-full sm:w-auto"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden />
                <span>Email Resume</span>
              </a>
              <Link href="/#contact" className="btn btn-ghost w-full sm:w-auto">
                <span>Contact Us</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
              </Link>
            </div>
          </div>
        </FadeInSection>
      </Container>
    </main>
  );
}
