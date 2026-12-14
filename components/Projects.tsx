"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Layers } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { EASE_ENTERPRISE } from "@/lib/motion/framer";
import {
  ensureGsapPlugins,
  gsap,
  GSAP_EASE,
  NO_REDUCED_MOTION_QUERY,
  useGSAP,
} from "@/lib/motion/gsap";
import {
  projectCaseStudies,
  projectFilterCategories,
  type ProjectCaseStudy,
  type ProjectFilterCategory,
} from "@/lib/projects";
import { Container, EyebrowBadge } from "./ui";

function getEditorialSpan(index: number, total: number): string {
  if (total === 1) return "md:col-span-2 lg:col-span-12";
  if (total === 2) {
    return index === 0 ? "md:col-span-1 lg:col-span-7" : "md:col-span-1 lg:col-span-5";
  }
  const mod = index % 4;
  if (index === total - 1 && total % 2 === 1) {
    return "md:col-span-2 lg:col-span-12";
  }
  return mod === 0 || mod === 3
    ? "md:col-span-1 lg:col-span-7"
    : "md:col-span-1 lg:col-span-5";
}

function ProjectCard({
  project,
  spanClass,
  isWide,
}: {
  project: ProjectCaseStudy;
  spanClass: string;
  isWide: boolean;
}) {
  return (
    <div data-project-card className={`min-w-0 ${spanClass}`}>
      <article
        className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B1730]/80 transition-colors duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#1264F5]/75 ${
          isWide ? "lg:grid lg:grid-cols-[0.72fr_1.28fr] lg:items-stretch" : ""
        }`}
      >
        {/* Compact Uncropped Thumbnail Stage with Clip-Path Reveal & 400ms Hover Scale */}
        <div
          data-project-media
          className={`relative flex items-center justify-center overflow-hidden border-b border-white/10 bg-[#050B18] px-6 pb-5 pt-11 sm:px-8 sm:pb-6 sm:pt-12 ${
            isWide
              ? "h-44 sm:h-48 lg:h-full lg:min-h-[220px] lg:border-b-0 lg:border-r lg:pt-12"
              : "h-44 sm:h-48"
          }`}
        >
          {/* Subtle radial glow behind artwork */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-[400ms] group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(circle at 50% 54%, rgba(18, 100, 245, 0.24), rgba(0, 200, 255, 0.08) 42%, transparent 72%)",
            }}
          />

          <div className="relative z-10 flex h-full w-full items-center justify-center">
            <Image
              src={project.thumbnail}
              alt={project.thumbnailAlt}
              width={project.thumbnail.width}
              height={project.thumbnail.height}
              loading="lazy"
              sizes={
                isWide
                  ? "(max-width: 767px) 220px, (max-width: 1023px) 260px, 240px"
                  : "(max-width: 767px) 220px, 240px"
              }
              className="max-h-[116px] w-auto max-w-[82%] rounded-xl object-contain drop-shadow-[0_14px_28px_rgba(18,100,245,0.4)] transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] sm:max-h-[132px]"
            />
          </div>

          {/* Industry / Category Pill */}
          <div className="absolute left-3.5 top-3.5 z-20 flex items-center gap-2 sm:left-4 sm:top-4">
            <span className="rounded-full border border-white/15 bg-[#050B18]/85 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94A3B8] backdrop-blur-sm transition-colors duration-[400ms] group-hover:border-[#00C8FF]/60 group-hover:text-[#00C8FF]">
              {project.industryCategory}
            </span>
          </div>
        </div>

        {/* Text & Stack Content */}
        <div
          data-project-text
          className="relative z-10 flex flex-1 flex-col justify-between p-4 min-[375px]:p-6 md:p-7 lg:p-8"
        >
          <div>
            <h3 className="font-display text-xl font-bold tracking-tight text-white transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 md:text-2xl">
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] md:text-[15px]">
              {project.shortDescription}
            </p>

            {/* Technology Stack Pills */}
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-white/10 bg-[#101E35] px-2.5 py-1 font-mono text-[11px] font-medium text-white/85"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-white/10 pt-5">
            <Link
              href={`/projects/${project.slug}/`}
              className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#00C8FF] transition-colors duration-[400ms] group-hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#00C8FF] after:absolute after:inset-0 after:z-0"
            >
              <span>View Case Study</span>
              <ArrowRight
                aria-hidden
                className="h-4 w-4 transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[5px]"
              />
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function Projects({
  variant = "section",
}: {
  variant?: "section" | "page";
}) {
  const rootRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projectCaseStudies;
    return projectCaseStudies.filter((p) => p.filterCategory === activeFilter);
  }, [activeFilter]);

  useGSAP(
    () => {
      if (!rootRef.current) return;
      ensureGsapPlugins();

      const mm = gsap.matchMedia(rootRef);

      mm.add(NO_REDUCED_MOTION_QUERY, () => {
        gsap.from("[data-projects-head]", {
          y: 28,
          opacity: 0,
          duration: 0.65,
          ease: GSAP_EASE.enterprise,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-projects-head]",
            start: "top 86%",
            once: true,
          },
        });

        gsap.from("[data-project-media]", {
          clipPath: "inset(8% 0% 8% 0% round 12px)",
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: GSAP_EASE.enterprise,
          clearProps: "clipPath,opacity",
          scrollTrigger: {
            trigger: "[data-projects-grid]",
            start: "top 84%",
            once: true,
          },
        });

        gsap.from("[data-project-text]", {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          delay: 0.12,
          ease: GSAP_EASE.enterprise,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-projects-grid]",
            start: "top 84%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  const isPage = variant === "page";
  const HeadingTag = isPage ? "h1" : "h2";

  return (
    <section
      id="projects"
      ref={rootRef}
      aria-labelledby="projects-title"
      className={`relative overflow-hidden border-t border-white/10 bg-[#050B18] ${
        isPage ? "pb-16 pt-24 sm:pb-20 sm:pt-28 md:pb-24 md:pt-36" : "py-16 md:py-24 lg:py-28"
      }`}
    >
      {/* Subtle Ambient Glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -right-24 top-20 h-[440px] w-[440px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(18, 100, 245, 0.14), transparent 70%)",
          }}
        />
      </div>

      <Container className="relative z-10">
        {/* Heading + View All Projects CTA */}
        <div
          data-projects-head
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <EyebrowBadge dot>OUR WORK</EyebrowBadge>
            <HeadingTag id="projects-title" className="h2 mt-4 text-white">
              Real Solutions. Meaningful Impact.
            </HeadingTag>
            <p className="lead mt-4 text-[#94A3B8]">
              Explore selected projects and solution architectures that demonstrate our approach
              to solving business and technology challenges.
            </p>
          </div>

          {!isPage && (
            <div className="shrink-0">
              <Link
                href="/projects/"
                className="group inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-white/15 bg-[#101E35] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#00C8FF]/60 hover:bg-[#152642] hover:text-[#00C8FF]"
              >
                <Layers className="h-4 w-4 text-[#00C8FF]" aria-hidden />
                <span>View All Projects</span>
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-[5px]"
                />
              </Link>
            </div>
          )}
        </div>

        {/* Interactive Category Filtering */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-2.5 md:mt-10"
        >
          {projectFilterCategories.map((category) => {
            const isSelected = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(category)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-300 md:px-5 md:text-sm ${
                  isSelected
                    ? "border-[#00C8FF]/60 bg-[#1264F5] text-white shadow-[0_0_20px_-6px_rgba(18,100,245,0.75)]"
                    : "border-white/10 bg-[#0B1730]/80 text-[#94A3B8] hover:border-white/25 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Grid with Smooth 300ms Filter Transition */}
        <div data-projects-grid className="mt-8 md:mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: reduced ? 0.01 : 0.15, ease: EASE_ENTERPRISE }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-7"
            >
              {filteredProjects.map((project, idx) => {
                const spanClass = getEditorialSpan(idx, filteredProjects.length);
                const isWide = spanClass.includes("lg:col-span-12");
                return (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    spanClass={spanClass}
                    isWide={isWide}
                  />
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
