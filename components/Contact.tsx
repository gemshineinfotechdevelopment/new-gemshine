"use client";
import { ExternalLink, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { useRef } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import {
  ensureGsapPlugins,
  gsap,
  GSAP_EASE,
  NO_REDUCED_MOTION_QUERY,
  useGSAP,
} from "@/lib/motion/gsap";
import { fullAddress, site, whatsappUrl } from "@/lib/site";
import ContactForm from "./ContactForm";
import { CircuitBackdrop, Reveal } from "./ui";

const socials = [
  ["LinkedIn", site.social.linkedin, FaLinkedinIn],
  ["Instagram", site.social.instagram, FaInstagram],
  ["Facebook", site.social.facebook, FaFacebookF],
] as const;

export default function Contact() {
  const rootRef = useRef<HTMLElement>(null);
  const q = encodeURIComponent(site.mapQuery);

  useGSAP(
    () => {
      if (!rootRef.current) return;
      ensureGsapPlugins();

      const mm = gsap.matchMedia(rootRef);
      mm.add(NO_REDUCED_MOTION_QUERY, () => {
        gsap.from("[data-contact-info-card]", {
          y: 22,
          opacity: 0,
          duration: 0.58,
          stagger: 0.09,
          ease: GSAP_EASE.enterprise,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-contact-info]",
            start: "top 86%",
            once: true,
          },
        });

        gsap.from("[data-contact-map]", {
          scale: 0.96,
          opacity: 0,
          duration: 0.7,
          ease: GSAP_EASE.enterprise,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-contact-map]",
            start: "top 88%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section id="contact" ref={rootRef} className="relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#050B18] via-[#071124] to-[#0B1730]/60 py-16 md:py-24 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute -left-32 top-16 h-[460px] w-[460px] rounded-full" style={{ background: "radial-gradient(circle, rgba(18, 100, 245, 0.2), transparent 68%)" }} />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-12 h-[500px] w-[500px] rounded-full" style={{ background: "radial-gradient(circle, rgba(0, 200, 255, 0.14), transparent 68%)" }} />
      <div aria-hidden className="grid-bg absolute inset-0 opacity-65" />
      <CircuitBackdrop />

      <div className="wrap relative z-10">
        <Reveal>
          <p className="eyebrow">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
            <span>Secure Direct Channel</span>
          </p>
          <h2 className="h2 mt-4">Contact Us</h2>
          <p className="lead mt-4">Tell us what you need. Call, email, message us on WhatsApp or use the secure enquiry form.</p>
        </Reveal>

        <div className="mt-10 grid items-start gap-8 sm:mt-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-10">
          <Reveal className="min-w-0 space-y-6">
            <div className="cyber-card p-4 min-[375px]:p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <h3 className="text-lg font-bold tracking-[0.06em] sm:text-xl sm:tracking-[0.09em]">{site.name}</h3>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00C8FF]/30 bg-[#1264F5]/15 px-2.5 py-1 text-[11px] font-semibold text-[#00C8FF]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00C8FF] shadow-[0_0_8px_#00C8FF]" />
                  Sivakasi, India
                </span>
              </div>

              <address data-contact-info className="mt-5 space-y-3 not-italic">
                <div data-contact-info-card className="flex gap-3.5 rounded-xl border border-white/10 bg-[#050B18]/75 p-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#00C8FF]/30 bg-[#0B1730] text-[#00C8FF]"><MapPin className="h-5 w-5" aria-hidden /></span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#00C8FF]">Office Address</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#94A3B8]">{fullAddress}</p>
                  </div>
                </div>
                <a data-contact-info-card href={site.phoneHref} className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#050B18]/75 p-3.5 transition-colors hover:border-[#00C8FF]/45 hover:text-[#00C8FF]">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#00C8FF]/30 bg-[#0B1730] text-[#00C8FF]"><Phone className="h-5 w-5" aria-hidden /></span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#94A3B8]">Phone / Direct Call</p>
                    <p className="mt-0.5 text-sm font-semibold text-white sm:text-base">{site.phone}</p>
                  </div>
                </a>
                <a data-contact-info-card href={`mailto:${site.email}`} className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#050B18]/75 p-3.5 transition-colors hover:border-[#00C8FF]/45 hover:text-[#00C8FF]">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#00C8FF]/30 bg-[#0B1730] text-[#00C8FF]"><Mail className="h-5 w-5" aria-hidden /></span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#94A3B8]">Email Support</p>
                    <p className="mt-0.5 break-all text-sm font-semibold text-white sm:text-base">{site.email}</p>
                  </div>
                </a>
              </address>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full sm:w-auto">
                  <MessageCircle className="h-5 w-5 shrink-0 text-[#00C8FF]" aria-hidden />
                  Chat on WhatsApp
                </a>
                <ul className="flex items-center gap-2.5" aria-label="Social media">
                  {socials.map(([label, url, Icon]) => (
                    <li key={label}>
                      {url ? (
                        <a href={url} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-11 w-11 place-items-center rounded-lg border border-white/15 bg-[#050B18]/80 text-[#00C8FF] transition hover:-translate-y-0.5 hover:border-[#00C8FF] hover:bg-[#1264F5] hover:text-white hover:shadow-[0_0_20px_rgba(0,200,255,0.45)]">
                          <Icon aria-hidden />
                        </a>
                      ) : (
                        <span role="img" aria-label={`${label} profile link coming soon`} className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-[#050B18]/50 text-[#94A3B8]">
                          <Icon aria-hidden />
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div data-contact-map className="rounded-2xl border border-white/10 bg-[#0B1730] p-1 shadow-[0_18px_48px_-18px_rgba(18,100,245,0.35)]">
              <div className="overflow-hidden rounded-[calc(1rem-4px)] bg-[#050B18]">
                <iframe title="Map showing the GemShine Infotech location in Satchiyapuram, Sivakasi" src={site.mapEmbedUrl} allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" className="block h-64 w-full border-0 sm:h-72" />
              </div>
            </div>
            <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-cyan hover:underline">
              Open in Google Maps
              <ExternalLink className="h-4 w-4" aria-hidden />
            </a>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
