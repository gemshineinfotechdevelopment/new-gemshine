import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ogImg from "@/assets/og.png";
import ServiceDetail from "@/components/ServiceDetail";
import { serviceDetails, serviceSlugs } from "@/lib/service-details";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const detail = serviceDetails[slug];
  if (!detail) return {};
  const pageTitle = `${detail.title} | ${site.name}`;
  return {
    title: detail.title,
    description: detail.metaDescription,
    alternates: { canonical: "./" },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      url: "./",
      siteName: site.name,
      title: pageTitle,
      description: detail.metaDescription,
      locale: "en_IN",
      images: [{ url: ogImg.src, width: 1200, height: 630, alt: pageTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: detail.metaDescription,
      images: [ogImg.src],
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const detail = serviceDetails[slug];
  if (!detail) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/#services` },
          { "@type": "ListItem", position: 3, name: detail.title, item: `${site.url}/services/${detail.slug}/` },
        ],
      },
      {
        "@type": "Service",
        name: detail.title,
        description: detail.metaDescription,
        provider: { "@id": `${site.url}/#organization` },
        areaServed: { "@type": "Place", name: `${site.address.city}, ${site.address.region}, ${site.address.country}` },
        url: `${site.url}/services/${detail.slug}/`,
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <ServiceDetail slug={slug} />
    </>
  );
}
