import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ogImg from "@/assets/og.png";
import {
  FadeInSection,
  ImageReveal,
  SlideReveal,
  StaggerGroup,
  StaggerItem,
  TextReveal,
} from "@/components/animation";
import { Container, EyebrowBadge } from "@/components/ui";
import { getProjectBySlug, projectSlugs } from "@/lib/projects";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const pageTitle = `${project.title} | ${site.name}`;
  return {
    title: project.title,
    description: project.shortDescription,
    alternates: { canonical: "./" },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      url: "./",
      siteName: site.name,
      title: pageTitle,
      description: project.shortDescription,
      locale: "en_IN",
      images: [{ url: ogImg.src, width: 1200, height: 630, alt: pageTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: project.shortDescription,
      images: [ogImg.src],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${site.url}/projects/` },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `${site.url}/projects/${project.slug}/`,
      },
    ],
  };

  return (
    <main id="main" className="relative overflow-hidden bg-[#050B18] pb-16 pt-24 sm:pb-20 sm:pt-28 md:pb-28 md:pt-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c") }}
      />

      <Container>
        <Link
          href="/projects/"
          className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#94A3B8] transition-colors hover:text-[#00C8FF]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          <span>Back to All Projects</span>
        </Link>

        {/* Header */}
        <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <FadeInSection y={22}>
            <EyebrowBadge dot>{project.industryCategory}</EyebrowBadge>
            <TextReveal as="h1" scrollTriggered={false} delay={0.08} className="display-1 mt-5 text-white">
              {project.title}
            </TextReveal>
            <p className="lead mt-5 text-[#94A3B8]">{project.overview}</p>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technology stack">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-white/10 bg-[#101E35] px-3 py-1.5 font-mono text-xs font-medium text-white/90"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link href="/#contact" className="btn btn-primary w-full sm:w-auto">
                <span>Discuss a Similar Project</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
              </Link>
              <Link href={project.relatedServiceHref} className="btn btn-ghost w-full sm:w-auto">
                <Layers className="h-4 w-4 shrink-0 text-[#00C8FF]" aria-hidden />
                <span>{project.relatedServiceLabel}</span>
              </Link>
            </div>
          </FadeInSection>

          <ImageReveal axis="vertical" delay={0.12} className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0B1730] p-6 sm:p-8">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, rgba(18, 100, 245, 0.24), rgba(0, 200, 255, 0.08) 46%, transparent 74%)",
              }}
            />
            <Image
              src={project.thumbnail}
              alt={project.thumbnailAlt}
              width={project.thumbnail.width}
              height={project.thumbnail.height}
              priority
              sizes="(max-width: 1023px) 85vw, 38vw"
              className="relative z-10 max-h-full w-auto max-w-full rounded-xl object-contain drop-shadow-[0_18px_36px_rgba(18,100,245,0.42)]"
            />
          </ImageReveal>
        </div>

        {/* Challenge & Solution Architecture */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <SlideReveal direction="left">
            <section className="h-full rounded-2xl border border-white/10 bg-[#0B1730]/75 p-4 min-[375px]:p-6 md:p-8">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#00C8FF]">
                01 &middot; Problem Context
              </p>
              <h2 className="h3 mt-3 text-white">Business &amp; Technical Challenge</h2>
              <p className="mt-4 text-sm leading-[1.75] text-[#94A3B8] md:text-base">
                {project.challenge}
              </p>
            </section>
          </SlideReveal>

          <SlideReveal direction="right" delay={0.08}>
            <section className="h-full rounded-2xl border border-white/10 bg-[#101E35] p-4 min-[375px]:p-6 md:p-8">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#00C8FF]">
                02 &middot; Implementation
              </p>
              <h2 className="h3 mt-3 text-white">Solution Architecture</h2>
              <ul className="mt-4 space-y-3">
                {project.solutionArchitecture.map((step) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-[#CBD5E1] md:text-[15px]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00C8FF]" aria-hidden />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </section>
          </SlideReveal>
        </div>

        {/* Deliverables */}
        <FadeInSection className="mt-8 rounded-2xl border border-white/10 bg-[#0B1730]/75 p-4 min-[375px]:p-6 md:p-8">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#00C8FF]">
            03 &middot; Key Deliverables
          </p>
          <h2 className="h3 mt-3 text-white">What This Architecture Delivers</h2>
          <StaggerGroup stagger={0.08} className="mt-5 grid gap-4 sm:grid-cols-2">
            {project.deliverables.map((item) => (
              <StaggerItem
                key={item}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#050B18]/75 p-4 text-sm text-white/90"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00C8FF]" aria-hidden />
                <span>{item}</span>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </FadeInSection>
      </Container>
    </main>
  );
}
