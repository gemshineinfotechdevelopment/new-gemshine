"use client";

import { LifeBuoy, Map, Rocket, Search } from "lucide-react";
import { useRef } from "react";
import {
  ensureGsapPlugins,
  gsap,
  NO_REDUCED_MOTION_QUERY,
  useGSAP,
} from "@/lib/motion/gsap";
import { Container, EyebrowBadge, Reveal } from "./ui";

const steps = [
  { n: "01", t: "DISCOVER", d: "Understand business requirements.", i: Search },
  { n: "02", t: "PLAN", d: "Develop the right technology strategy.", i: Map },
  { n: "03", t: "IMPLEMENT", d: "Deliver professional solutions.", i: Rocket },
  { n: "04", t: "SUPPORT", d: "Provide ongoing assistance and improvement.", i: LifeBuoy },
];

export default function Process() {
  const rootRef = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      if (!rootRef.current) return;
      ensureGsapPlugins();

      const mm = gsap.matchMedia(rootRef);
      mm.add(NO_REDUCED_MOTION_QUERY, () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 82%",
            end: "bottom 62%",
            scrub: 0.6,
          },
        });
        tl.fromTo(".line-x", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 4 }, 0)
          .fromTo(".line-y", { scaleY: 0 }, { scaleY: 1, ease: "none", duration: 4 }, 0);

        gsap.utils.toArray<HTMLElement>(".node").forEach((el, i) => {
          tl.fromTo(
            el,
            { opacity: 0.5, scale: 0.84 },
            { opacity: 1, scale: 1, duration: 0.6 },
            i * 1.1,
          );
        });

        gsap.from(".process-card", {
          y: 28,
          opacity: 0,
          duration: 0.62,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 84%",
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
      aria-labelledby="process-title"
      className="relative overflow-hidden border-t border-white/10 bg-[#050B18] py-16 md:py-24 lg:py-28"
    >
      <Container className="relative">
        <Reveal>
          <EyebrowBadge dot>Execution Framework</EyebrowBadge>
          <h2 id="process-title" className="h2 mt-4 text-white">
            Our Work Process
          </h2>
        </Reveal>

        <ol
          ref={rootRef}
          className="relative mt-10 grid gap-6 sm:mt-14 sm:gap-8 lg:grid-cols-4 lg:gap-6"
        >
          <li
            aria-hidden
            className="line-y absolute bottom-8 left-7 top-8 w-0.5 origin-top bg-gradient-to-b from-[#00C8FF] to-[#1264F5] shadow-[0_0_14px_#1264F5] sm:left-8 lg:hidden"
          />
          <li
            aria-hidden
            className="line-x absolute left-8 right-[18%] top-8 hidden h-0.5 origin-left bg-gradient-to-r from-[#00C8FF] to-[#1264F5] shadow-[0_0_14px_#1264F5] lg:block"
          />

          {steps.map(({ n, t, d, i: Icon }) => (
            <li key={n} className="relative flex gap-4 sm:gap-6 lg:block">
              <div className="node relative grid h-14 w-14 shrink-0 place-items-center sm:h-16 sm:w-16">
                <span className="absolute inset-[8px] rotate-45 rounded-md border border-[#00C8FF] bg-[#0B1730] shadow-[0_0_24px_rgba(18,100,245,0.55)] sm:inset-[9px]" />
                <Icon className="relative h-5 w-5 text-[#00C8FF] sm:h-6 sm:w-6" aria-hidden />
              </div>
              <div className="process-card surface-card surface-card-hover min-w-0 flex-1 p-5 lg:mt-6">
                <h3 className="text-base font-semibold text-white sm:text-lg">
                  <span className="mr-2.5 font-mono text-[#00C8FF]">{n}</span>
                  {t}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8] sm:text-[0.95rem]">
                  {d}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
