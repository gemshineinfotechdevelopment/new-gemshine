import type { Metadata } from "next";
import ogImg from "@/assets/og.png";
import { FadeInSection, StaggerGroup, StaggerItem, TextReveal } from "@/components/animation";
import { fullAddress, site } from "@/lib/site";

const title = "Terms & Conditions";
const description = "Website usage terms, intellectual property, service information, and legal disclaimers for GEMSHINE INFOTECH.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "./" },
  robots: { index: true, follow: true },
  openGraph: { type: "website", url: "./", siteName: site.name, title: `${title} | ${site.name}`, description, locale: "en_IN", images: [{ url: ogImg.src, width: 1200, height: 630, alt: `${title} | ${site.name}` }] },
  twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: [ogImg.src] },
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
    { "@type": "ListItem", position: 2, name: "Terms & Conditions", item: `${site.url}/terms/` },
  ],
};

const sections: [string, string][] = [
  ["Website usage terms", `By accessing and using this website (${site.url}), you agree to use it only for lawful informational and business enquiry purposes. You must not attempt to disrupt, probe, scrape, or gain unauthorized access to the site or any connected service.`],
  ["Intellectual property", `All brand names, logos, graphics, 3D visuals, text, and layout code published on this website are the property of ${site.name} or used with permission, unless otherwise noted. You may view and share links for legitimate business reference, but you may not copy, republish, or redistribute site assets for commercial reuse without written consent.`],
  ["Service information", `Descriptions of IT support, cyber security auditing, web development, mobile app development, and digital marketing services on this website are provided for general information. Exact deliverables, timelines, pricing, and support terms are confirmed only in a mutually agreed written proposal or service agreement.`],
  ["User responsibilities", "When submitting a contact or business enquiry form, you are responsible for providing accurate contact details and ensuring that you do not transmit confidential credentials, passwords, or unlawful material through general enquiry forms."],
  ["Limitation of liability", `While ${site.name} aims to keep website information accurate and accessible, the website is provided on an \"as-is\" and \"as-available\" basis. To the fullest extent permitted by applicable law, ${site.name} is not liable for indirect or incidental damages arising from temporary unavailability or reliance on general informational pages.`],
  ["External links", "This website includes links and embeds for third-party services such as Google Maps, WhatsApp, and social media profiles. Those third-party platforms are governed by their own terms and privacy policies, and we are not responsible for their external content or availability."],
  ["Service availability", "We may modify, update, suspend, or discontinue any part of this website or listed service offerings at any time without prior notice."],
  ["Updates to terms", "We may revise these Terms & Conditions periodically. Any updates will be published on this page with a revised effective date."],
];

export default function Terms() {
  return (
    <main id="main" className="relative overflow-hidden bg-[#050B18] pb-16 pt-24 sm:pb-24 sm:pt-32 lg:pt-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c") }} />
      <div className="wrap !max-w-3xl">
        <FadeInSection y={20}>
          <p className="eyebrow">Legal &amp; Compliance</p>
          <TextReveal as="h1" scrollTriggered={false} delay={0.08} className="h2 mt-4">
            Terms &amp; Conditions
          </TextReveal>
          <p className="mt-4 text-mist">Last updated: 7 December 2026</p>
        </FadeInSection>
        <StaggerGroup stagger={0.07} className="mt-8 space-y-5">
          {sections.map(([h, p]) => (
            <StaggerItem key={h} className="cyber-card p-4 min-[375px]:p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-white sm:text-xl">{h}</h2>
              <p className="lead mt-2.5 text-sm sm:text-base">{p}</p>
            </StaggerItem>
          ))}
          <StaggerItem className="cyber-card p-4 min-[375px]:p-5 sm:p-6">
            <h2 className="text-lg font-semibold text-white sm:text-xl">Contact information</h2>
            <p className="lead mt-2.5 text-sm sm:text-base">For questions regarding these terms, contact {site.name}, {fullAddress} Email <a className="break-words text-cyan underline" href={`mailto:${site.email}`}>{site.email}</a> or call <a className="whitespace-nowrap text-cyan underline" href={site.phoneHref}>{site.phone}</a>.</p>
          </StaggerItem>
          <StaggerItem className="rounded-xl border border-white/10 bg-[#0B1730]/75 px-4 py-3 text-xs leading-relaxed text-[#94A3B8]">
            Note: Legal jurisdiction/governing law clauses and specific commercial engagement terms should be confirmed with company legal counsel prior to formal publication.
          </StaggerItem>
        </StaggerGroup>
      </div>
    </main>
  );
}
