import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import logoPng from "@/assets/logo.png";
import ogImg from "@/assets/og.png";
import Providers from "@/components/Providers";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { CursorGlow } from "@/components/ui";
import { services, site } from "@/lib/site";

const title = "GEMSHINE INFOTECH | Cyber Security, IT & Business Solutions in Sivakasi";
const description = "GEMSHINE INFOTECH provides IT support, cyber security audits, web development, mobile app development and digital marketing from Sivakasi, Tamil Nadu.";
const gscToken = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | GEMSHINE INFOTECH" },
  description,
  keywords: [
    "GEMSHINE INFOTECH",
    "cyber security audit Sivakasi",
    "IT support Sivakasi",
    "web development Sivakasi",
    "mobile app development Tamil Nadu",
    "digital marketing Sivakasi",
    "network security",
    "IT infrastructure solutions",
  ],
  alternates: { canonical: "./" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  ...(gscToken ? { verification: { google: gscToken } } : {}),
  openGraph: { type: "website", url: "./", siteName: "GEMSHINE INFOTECH", title, description, locale: "en_IN", images: [{ url: ogImg.src, width: 1200, height: 630, alt: "GEMSHINE INFOTECH – Integrated IT & Business Solutions" }] },
  twitter: { card: "summary_large_image", title, description, images: [ogImg.src] },
};
export const viewport: Viewport = { themeColor: "#050B18" };

const sameAs = Object.values(site.social).filter(Boolean);
const address = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: site.address.city,
  addressRegion: site.address.region,
  postalCode: site.address.postal,
  addressCountry: "IN",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      alternateName: site.legalLine,
      url: site.url,
      logo: `${site.url}${logoPng.src}`,
      email: site.email,
      telephone: "+918946045544",
      address,
      sameAs,
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description,
      publisher: { "@id": `${site.url}/#organization` },
      inLanguage: "en-IN",
    },
    {
      "@type": ["LocalBusiness", "ProfessionalService"],
      "@id": `${site.url}/#localbusiness`,
      name: site.name,
      alternateName: site.legalLine,
      slogan: site.tagline,
      description,
      url: site.url,
      logo: `${site.url}${logoPng.src}`,
      image: `${site.url}${ogImg.src}`,
      telephone: "+918946045544",
      email: site.email,
      address,
      geo: { "@type": "GeoCoordinates", latitude: 9.466643359159447, longitude: 77.78327374450062 },
      sameAs,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, url: `${site.url}${s.href}` } })),
      },
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>
        <noscript><style>{`.reveal{opacity:1!important;transform:none!important}`}</style></noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <a href="#main" className="sr-only z-[70] bg-cyber px-4 py-3 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
        <Providers>
          <Navbar />
          {children}
          <Footer />
          <CursorGlow />
        </Providers>
      </body>
    </html>
  );
}
