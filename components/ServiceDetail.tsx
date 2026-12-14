"use client";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Check,
  ChevronDown,
  ClipboardCheck,
  Code2,
  Compass,
  FileCheck2,
  FileText,
  Globe,
  Headset,
  Layers,
  Layout,
  Lock,
  Mail,
  MailWarning,
  Megaphone,
  MessageCircle,
  Network,
  PenTool,
  Phone,
  Rocket,
  Search,
  Server,
  Settings2,
  Share2,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Target,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  ensureGsapPlugins,
  gsap,
  GSAP_EASE,
  NO_REDUCED_MOTION_QUERY,
  useGSAP,
} from "@/lib/motion/gsap";
import ContactForm from "./ContactForm";
import { CircuitBackdrop, Magnetic, Reveal } from "./ui";
import Visual from "./Visual";
import { serviceDetails, type DetailIcon, type ServiceCapability } from "@/lib/service-details";
import { fullAddress, services, site, whatsappUrl } from "@/lib/site";

const iconMap: Record<DetailIcon, LucideIcon> = {
  activity: Activity,
  award: Award,
  barChart: BarChart3,
  bookOpen: BookOpen,
  briefcase: Briefcase,
  clipboardCheck: ClipboardCheck,
  code2: Code2,
  compass: Compass,
  fileCheck2: FileCheck2,
  fileText: FileText,
  globe: Globe,
  headset: Headset,
  layers: Layers,
  layout: Layout,
  lock: Lock,
  mail: Mail,
  mailWarning: MailWarning,
  megaphone: Megaphone,
  network: Network,
  penTool: PenTool,
  rocket: Rocket,
  search: Search,
  server: Server,
  settings2: Settings2,
  share2: Share2,
  shieldAlert: ShieldAlert,
  shieldCheck: ShieldCheck,
  shoppingBag: ShoppingBag,
  smartphone: Smartphone,
  sparkles: Sparkles,
  target: Target,
  users: Users,
  wrench: Wrench,
};

function CapabilityCard({ cap, index }: { cap: ServiceCapability; index: number }) {
  const Icon = iconMap[cap.icon];
  return (
    <Reveal delay={(index % 3) * 0.04} className="h-full">
      <article className="cyber-card cyber-card-hover flex h-full flex-col p-4 min-[375px]:p-5 sm:p-7">
          <div className="flex items-center gap-3.5">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-cyan/40 bg-[#001D3D]/80 shadow-[0_0_20px_rgb(0_107_255/.3)]">
              <Icon className="h-6 w-6 text-cyan" aria-hidden />
            </div>
            <h3 className="text-xl font-semibold leading-snug">{cap.title}</h3>
          </div>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-mist">{cap.summary}</p>
          <ul className="mt-5 space-y-2.5 text-[0.93rem] text-white/90">
            {cap.includes.map((item) => (
              <li key={item} className="flex gap-2.5">
                <Check className="mt-1 h-4 w-4 shrink-0 text-cyan" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-6">
            <div className="border-t border-neon/20 pt-4 text-sm">
              <span className="font-semibold text-cyan">Business impact: </span>
              <span className="text-mist">{cap.outcome}</span>
            </div>
          </div>
      </article>
    </Reveal>
  );
}

export default function ServiceDetail({ slug }: { slug: string }) {
  const detail = serviceDetails[slug];
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!rootRef.current) return;
      ensureGsapPlugins();

      const mm = gsap.matchMedia(rootRef);
      mm.add(NO_REDUCED_MOTION_QUERY, () => {
        gsap.from("[data-sd-hero-item]", {
          y: 26,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: GSAP_EASE.enterprise,
          clearProps: "transform,opacity",
        });

        gsap.from("[data-sd-showcase]", {
          scale: 0.94,
          y: 24,
          opacity: 0,
          duration: 0.75,
          delay: 0.22,
          ease: GSAP_EASE.enterprise,
          clearProps: "transform,opacity",
        });

        gsap.from("[data-sd-process-line]", {
          scaleX: 0,
          transformOrigin: "left center",
          ease: "none",
          scrollTrigger: {
            trigger: "#process",
            start: "top 78%",
            end: "bottom 72%",
            scrub: 0.6,
          },
        });

        gsap.from("[data-sd-step]", {
          y: 28,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: GSAP_EASE.enterprise,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#process",
            start: "top 82%",
            once: true,
          },
        });

        gsap.from("[data-sd-step-icon]", {
          scale: 0.72,
          opacity: 0,
          duration: 0.48,
          stagger: 0.1,
          delay: 0.12,
          ease: "back.out(1.6)",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#process",
            start: "top 82%",
            once: true,
          },
        });

        gsap.from("[data-sd-faq]", {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: GSAP_EASE.enterprise,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#faq",
            start: "top 84%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  if (!detail) return null;

  const EyebrowIcon = iconMap[detail.eyebrowIcon];
  const otherServices = services.filter((s) => s.slug !== detail.slug);

  return (
    <main id="main" ref={rootRef}>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#050B18] pb-16 pt-24 sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-36">
        <div aria-hidden className="aurora absolute inset-0" />
        <div aria-hidden className="pointer-events-none absolute -left-24 top-24 h-[420px] w-[420px] rounded-full" style={{ background: "radial-gradient(circle, rgba(18, 100, 245, 0.2), transparent 68%)" }} />
        <div aria-hidden className="grid-bg absolute inset-0 opacity-70" />
        <CircuitBackdrop />
        <div className="wrap relative z-10">
          <Link href="/#services" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cyan transition-colors hover:text-white">
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden />
            Back to All Services
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            <div className="min-w-0">
              <p data-sd-hero-item className="eyebrow">
                <EyebrowIcon className="h-4 w-4 shrink-0" aria-hidden />
                <span>{detail.eyebrow}</span>
              </p>
              <h1 data-sd-hero-item className="mt-5 text-[clamp(1.85rem,5vw,3.9rem)] font-bold leading-[1.1] tracking-[-0.025em]">
                <span className="bg-gradient-to-br from-white via-white to-[#8fdcff] bg-clip-text text-transparent">
                  {detail.title}
                </span>
              </h1>
              <p data-sd-hero-item className="lead mt-5 sm:mt-6">{detail.heroSummary}</p>
              <div data-sd-hero-item className="mt-7 flex flex-col gap-3.5 sm:mt-8 sm:flex-row sm:gap-4">
                <Magnetic glow className="w-full sm:w-auto">
                  <a href="#service-enquiry" className="btn btn-primary w-full sm:w-auto">
                    {detail.primaryCtaLabel}
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                  </a>
                </Magnetic>
                <Magnetic className="w-full sm:w-auto">
                  <a href={whatsappUrl(detail.whatsappText)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full sm:w-auto">
                    <MessageCircle className="h-4 w-4 shrink-0 text-cyan" aria-hidden />
                    Chat on WhatsApp
                  </a>
                </Magnetic>
              </div>
              <nav aria-label="On this page" className="mt-7 flex flex-wrap gap-2 text-xs sm:mt-8 sm:gap-2.5 sm:text-sm">
                {[
                  [detail.sections[0].title.split(" ")[0] + " Overview", `#${detail.sections[0].id}`],
                  [detail.sections[1].title.split(" ")[0] + " Details", `#${detail.sections[1].id}`],
                  ["Our Process", "#process"],
                  ["Deliverables", "#deliverables"],
                  ["FAQ", "#faq"],
                ].map(([label, href]) => (
                  <a key={href} href={href} className="inline-flex min-h-10 items-center rounded-lg border border-neon/25 bg-[#001D3D]/35 px-3 py-1.5 font-semibold text-mist transition-colors hover:border-cyan/60 hover:text-cyan sm:px-3.5 sm:py-2">
                    {label}
                  </a>
                ))}
              </nav>
            </div>

            <div data-sd-showcase className="min-w-0 rounded-2xl border border-white/10 bg-[#101E35] p-4 shadow-[0_24px_60px_-16px_rgba(18,100,245,0.35)] min-[375px]:p-5 sm:p-8">
                <Visual variant="icon" icon={detail.key} className="relative mx-auto h-44 w-full" />
                <h2 className="mt-2 text-center font-display text-lg font-semibold text-white">{detail.showcaseTitle}</h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {detail.showcasePillars.map((pillar) => (
                    <div key={pillar.label} className="rounded-xl border border-white/10 bg-[#050B18]/80 p-4">
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-cyan">{pillar.label}</p>
                      <p className="mt-1.5 text-sm text-mist">{pillar.text}</p>
                    </div>
                  ))}
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capability Sections (Part 1 & Part 2) */}
      {detail.sections.map((section, sectionIdx) => {
        const isSecond = sectionIdx === 1;
        const gridCols = section.capabilities.length === 2 ? "md:grid-cols-2 lg:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";
        return (
          <section key={section.id} id={section.id} className={`relative py-16 sm:py-24 lg:py-28 ${isSecond ? "bg-midnight" : "bg-abyss"}`}>
            {isSecond && <div aria-hidden className="grid-bg absolute inset-0 opacity-40" />}
            <div className="wrap relative">
              <Reveal>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan">{section.eyebrow}</p>
                <h2 className="h2 mt-2">{section.title}</h2>
                <p className="lead mt-4">{section.lead}</p>
              </Reveal>
              <div className={`mt-10 grid gap-5 sm:mt-12 sm:gap-6 ${gridCols}`}>
                {section.capabilities.map((cap, i) => (
                  <CapabilityCard key={cap.title} cap={cap} index={i} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* Process */}
      <section id="process" className="relative bg-abyss py-16 sm:py-24 lg:py-28">
        <div className="wrap">
          <Reveal>
            <h2 className="h2">{detail.processTitle}</h2>
            <p className="lead mt-4">{detail.processLead}</p>
          </Reveal>
          <ol className="relative mt-10 grid gap-9 sm:mt-14 sm:gap-10 lg:grid-cols-4 lg:gap-8">
            <li data-sd-process-line aria-hidden className="absolute left-8 right-[18%] top-8 hidden h-0.5 bg-gradient-to-r from-cyan to-cyber shadow-[0_0_14px_#00a3ff] lg:block" />
            {detail.steps.map(({ n, title, icon, desc }) => {
              const Icon = iconMap[icon];
              return (
                <li key={n} data-sd-step className="relative flex gap-4 sm:gap-5 lg:block">
                  <div data-sd-step-icon className="relative grid h-14 w-14 shrink-0 place-items-center sm:h-16 sm:w-16">
                    <span className="absolute inset-[8px] rotate-45 border border-cyan bg-[#051a45] shadow-[0_0_24px_rgb(0_163_255/.6)] sm:inset-[9px]" />
                    <Icon className="relative h-5 w-5 text-cyan sm:h-6 sm:w-6" aria-hidden />
                  </div>
                  <div className="min-w-0 lg:mt-7">
                    <h3 className="text-base font-semibold sm:text-lg">
                      <span className="mr-2 text-neon sm:mr-2.5">{n}</span>
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-mist sm:text-[0.95rem]">{desc}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Deliverables */}
      <section id="deliverables" className="relative bg-midnight py-16 sm:py-24 lg:py-28">
        <div className="wrap">
          <Reveal>
            <h2 className="h2">What You Receive</h2>
            <p className="lead mt-4">{detail.deliverablesLead}</p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {detail.deliverables.map((d, i) => {
              const Icon = iconMap[d.icon];
              return (
                <Reveal key={d.title} delay={(i % 3) * 0.06} className="min-w-0">
                  <div className="cyber-card cyber-card-hover h-full p-5 sm:p-6">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-cyan/35 bg-[#001D3D]/70 text-cyan"><Icon className="h-5 w-5" aria-hidden /></span>
                    <h3 className="mt-4 text-lg font-semibold">{d.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-mist">{d.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative bg-abyss py-16 sm:py-24 lg:py-28">
        <div className="wrap !max-w-4xl">
          <Reveal>
            <h2 className="h2">Frequently Asked Questions</h2>
            <p className="lead mt-4">{detail.faqLead}</p>
          </Reveal>
          <div className="mt-8 space-y-3 sm:mt-10">
            {detail.faqs.map((item, i) => {
              const isOpen = openFaq === i;
              const panelId = `faq-panel-${i}`;
              return (
                <div key={item.q} data-sd-faq className="cyber-card overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left font-display text-sm font-semibold transition-colors hover:text-cyan sm:min-h-16 sm:gap-4 sm:px-6 sm:py-4 sm:text-base"
                    >
                      <span>{item.q}</span>
                      <ChevronDown className={`h-5 w-5 shrink-0 text-cyan transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} aria-hidden />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-neon/15 px-4 pb-4 pt-3 text-sm leading-relaxed text-mist sm:px-6 sm:pb-5 sm:pt-4 sm:text-[0.95rem]">{item.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Direct Service Enquiry & Other Services */}
      <section id="service-enquiry" className="relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#050B18] via-[#071124] to-[#0B1730]/60 py-16 sm:py-24 lg:py-28">
        <div aria-hidden className="section-divider absolute inset-x-0 top-0" />
        <div aria-hidden className="aurora absolute inset-0 opacity-65" />
        <CircuitBackdrop />
        <div className="wrap relative z-10">
          <div className="grid items-start gap-8 sm:gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="min-w-0">
              <Reveal>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan">Get Started</p>
                <h2 className="h2 mt-2">{detail.enquiryTitle}</h2>
                <p className="lead mt-4">{detail.enquiryLead}</p>
              </Reveal>
              <div className="mt-7 space-y-2 text-mist">
                <a href={site.phoneHref} className="flex min-h-11 items-center gap-3 text-white hover:text-cyan">
                  <Phone className="h-5 w-5 shrink-0 text-cyan" aria-hidden />
                  {site.phone}
                </a>
                <a href={`mailto:${site.email}`} className="flex min-h-11 items-center gap-3 break-all text-white hover:text-cyan">
                  <Mail className="h-5 w-5 shrink-0 text-cyan" aria-hidden />
                  {site.email}
                </a>
                <p className="pt-2 text-sm text-mist">{fullAddress}</p>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href={whatsappUrl(detail.whatsappText)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full sm:w-auto">
                  <MessageCircle className="h-5 w-5 shrink-0 text-cyan" aria-hidden />
                  WhatsApp Us Directly
                </a>
                <Link href="/#services" className="btn btn-ghost w-full sm:w-auto">
                  <ArrowLeft className="h-4 w-4 shrink-0 text-cyan" aria-hidden />
                  All Services
                </Link>
              </div>
              <div className="mt-10 border-t border-neon/20 pt-6">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan">Explore Other Services</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {otherServices.map((s) => (
                    <li key={s.key}>
                      <Link href={s.href} className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-neon/25 bg-[#001D3D]/40 px-3 py-1.5 text-sm font-medium text-mist transition-colors hover:border-cyan/60 hover:text-cyan">
                        {s.title}
                        <ArrowRight className="h-3.5 w-3.5 text-cyan" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="min-w-0"><ContactForm initialMode="business" initialService={detail.title} /></div>
          </div>
        </div>
      </section>
    </main>
  );
}
