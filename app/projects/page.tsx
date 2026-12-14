import type { Metadata } from "next";
import ogImg from "@/assets/og.png";
import Projects from "@/components/Projects";
import { site } from "@/lib/site";

const title = "Projects & Solution Blueprints";
const description =
  "Explore Gemshine Infotech solution architectures across web development, mobile applications, e-commerce, and enterprise security software.";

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

export default function ProjectsPage() {
  return (
    <main id="main">
      <Projects variant="page" />
    </main>
  );
}
