"use client";

import { Building2, Cpu, Handshake } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import {
  ensureGsapPlugins,
  gsap,
  GSAP_EASE,
  NO_REDUCED_MOTION_QUERY,
  useGSAP,
} from "@/lib/motion/gsap";
import {
  marqueeRowOne,
  marqueeRowTwo,
  partnershipCategories,
  type MarqueeLogoItem,
  type PartnershipCategory,
} from "@/lib/partners";
import { Container } from "./ui";

const categoryIcons: Record<PartnershipCategory, typeof Building2> = {
  "Trusted Clients": Building2,
  "Technology Partners": Cpu,
  "Strategic Collaborations": Handshake,
};

function MarqueeCard({
  item,
  highlighted,
  dimmed,
}: {
  item: MarqueeLogoItem;
  highlighted: boolean;
  dimmed: boolean;
}) {
  return (
    <div
      className={`group/item flex h-16 shrink-0 items-center gap-3 rounded-xl border px-4 transition-all duration-300 md:h-20 md:gap-3.5 md:px-6 ${
        item.isPlaceholder
          ? "border-dashed border-white/15 bg-[#0B1730]/55"
          : "border-white/10 bg-[#101E35]/85"
      } ${
        highlighted
          ? "border-[#00C8FF]/45 shadow-[0_0_24px_-10px_rgba(0,200,255,0.45)]"
          : "hover:border-[#00C8FF]/35 hover:bg-[#101E35]"
      } ${dimmed ? "opacity-35" : ""}`}
    >
      {/* Equal visual height logo / placeholder slot */}
      <div
        className={`flex h-7 w-9 shrink-0 items-center justify-center transition-all duration-300 md:h-9 md:w-11 ${
          highlighted
            ? "opacity-100 grayscale-0"
            : "opacity-65 grayscale group-hover/item:opacity-100 group-hover/item:grayscale-0"
        }`}
      >
        {item.asset ? (
          <Image
            src={item.asset}
            alt={item.name}
            width={44}
            height={36}
            sizes="44px"
            className="h-7 w-auto max-w-[44px] object-contain md:h-9"
          />
        ) : (
          <span
            aria-hidden
            className="grid h-7 w-7 place-items-center rounded-lg border border-dashed border-white/20 bg-[#050B18]/70 text-[10px] font-bold tracking-wider text-[#94A3B8] transition-colors duration-300 group-hover/item:border-[#00C8FF]/45 group-hover/item:text-[#00C8FF] md:h-8 md:w-8"
          >
            LOGO
          </span>
        )}
      </div>

      <div className="min-w-0">
        <p className="font-display whitespace-nowrap text-xs font-semibold tracking-tight text-white/90 transition-colors duration-300 group-hover/item:text-white md:text-sm">
          {item.name}
        </p>
        <p className="whitespace-nowrap text-[10px] font-medium tracking-[0.04em] text-[#94A3B8] md:text-[11px]">
          {item.category} &middot; {item.subtitle}
        </p>
      </div>
    </div>
  );
}

function MarqueeRow({
  items,
  direction,
  activeCategory,
  dataAttr,
}: {
  items: MarqueeLogoItem[];
  direction: "left" | "right";
  activeCategory: PartnershipCategory | null;
  dataAttr: "left" | "right";
}) {
  const trackClass = direction === "left" ? "marquee-track-left" : "marquee-track-right";

  const renderGroup = (isDuplicate: boolean) => (
    <div
      aria-hidden={isDuplicate || undefined}
      className={`flex shrink-0 items-center gap-3 pr-3 md:gap-5 md:pr-5 lg:gap-6 lg:pr-6 ${
        isDuplicate ? "motion-reduce:hidden" : "motion-reduce:flex-wrap motion-reduce:justify-center"
      }`}
    >
      {items.map((item) => {
        const isMatch = activeCategory === item.category;
        return (
          <MarqueeCard
            key={`${isDuplicate ? "dup" : "main"}-${item.id}`}
            item={item}
            highlighted={Boolean(activeCategory && isMatch)}
            dimmed={Boolean(activeCategory && !isMatch)}
          />
        );
      })}
    </div>
  );

  return (
    <div
      {...(dataAttr === "left"
        ? { "data-trust-track-left": true }
        : { "data-trust-track-right": true })}
      className="marquee-viewport relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)] motion-reduce:[mask-image:none]"
    >
      <div className={`${trackClass} motion-reduce:!w-full motion-reduce:!transform-none motion-reduce:justify-center`}>
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}

export default function TrustedClients() {
  const rootRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<PartnershipCategory | null>(null);

  useGSAP(
    () => {
      if (!rootRef.current) return;
      ensureGsapPlugins();

      const mm = gsap.matchMedia(rootRef);

      mm.add(NO_REDUCED_MOTION_QUERY, () => {
        const tl = gsap.timeline({
          defaults: { ease: GSAP_EASE.enterprise },
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 82%",
            once: true,
          },
        });

        tl.from("[data-trust-heading]", {
          y: 24,
          opacity: 0,
          duration: 0.58,
          clearProps: "transform,opacity",
        })
          .from(
            "[data-trust-desc]",
            {
              y: 18,
              opacity: 0,
              duration: 0.52,
              clearProps: "transform,opacity",
            },
            "-=0.32",
          )
          .from(
            "[data-trust-cat]",
            {
              y: 16,
              opacity: 0,
              duration: 0.45,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            "-=0.25",
          )
          .from(
            "[data-trust-track-left]",
            {
              x: 36,
              opacity: 0,
              duration: 0.65,
              clearProps: "transform,opacity",
            },
            "-=0.2",
          )
          .from(
            "[data-trust-track-right]",
            {
              x: -36,
              opacity: 0,
              duration: 0.65,
              clearProps: "transform,opacity",
            },
            "-=0.5",
          );
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section
      id="partners"
      ref={rootRef}
      aria-labelledby="trusted-clients-title"
      className="relative overflow-hidden border-t border-white/10 bg-[#050B18] py-16 md:py-20 lg:py-24"
    >
      {/* Subtle top ambient radial accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-56 w-[680px] -translate-x-1/2 rounded-full"
        style={{
          background: "radial-gradient(ellipse, rgba(18, 100, 245, 0.14), transparent 72%)",
        }}
      />

      <Container className="relative z-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div data-trust-heading>
            <p className="eyebrow">Clients &amp; Ecosystem</p>
            <h2 id="trusted-clients-title" className="h2 mt-4">
              Trusted Technology. Meaningful Partnerships.
            </h2>
          </div>

          <p data-trust-desc className="lead mx-auto mt-4">
            Building reliable digital solutions through collaboration, innovation, and long-term
            partnerships.
          </p>
        </div>

        {/* Minimalist 3-Category Breakdown with Subtle Dividers */}
        <div className="mx-auto mt-10 grid max-w-5xl divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0B1730]/55 md:mt-12 md:grid-cols-3 md:divide-x md:divide-y-0">
          {partnershipCategories.map((cat) => {
            const Icon = categoryIcons[cat.id];
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                data-trust-cat
                aria-pressed={isSelected}
                onClick={() => setActiveCategory((prev) => (prev === cat.id ? null : cat.id))}
                className={`group flex cursor-pointer flex-col items-start p-5 text-left transition-colors duration-200 first:rounded-t-2xl last:rounded-b-2xl md:p-6 md:first:rounded-l-2xl md:first:rounded-tr-none md:last:rounded-r-2xl md:last:rounded-bl-none ${
                  isSelected
                    ? "bg-[#101E35]"
                    : "hover:bg-[#101E35]/65"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-3">
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border transition-colors ${
                      isSelected
                        ? "border-[#00C8FF]/50 bg-[#1264F5]/20 text-[#00C8FF]"
                        : "border-white/10 bg-[#101E35] text-[#00C8FF] group-hover:border-[#00C8FF]/35"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-opacity ${
                      isSelected
                        ? "bg-[#00C8FF] opacity-100 shadow-[0_0_8px_#00C8FF]"
                        : "bg-white/25 opacity-60 group-hover:opacity-100"
                    }`}
                    aria-hidden
                  />
                </div>
                <h3 className="font-display mt-3.5 text-sm font-bold text-white md:text-base">
                  {cat.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8] md:text-[13px]">
                  {cat.summary}
                </p>
              </button>
            );
          })}
        </div>
      </Container>

      {/* Full-Width Dual-Row Opposite Marquee Band */}
      <div className="relative mt-10 border-y border-white/10 bg-[#071022]/70 py-6 md:mt-12 md:py-8">
        <div className="space-y-4 md:space-y-5">
          <MarqueeRow
            items={marqueeRowOne}
            direction="left"
            activeCategory={activeCategory}
            dataAttr="left"
          />
          <MarqueeRow
            items={marqueeRowTwo}
            direction="right"
            activeCategory={activeCategory}
            dataAttr="right"
          />
        </div>

        <p className="mt-5 px-4 text-center text-[11px] font-medium tracking-[0.04em] text-[#94A3B8]/80">
          Verified company &amp; service practice assets shown alongside clearly labeled client and partner placeholder slots.
        </p>
      </div>
    </section>
  );
}
