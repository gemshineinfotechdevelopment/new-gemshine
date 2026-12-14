import type { Metadata } from "next";
import ogImg from "@/assets/og.png";
import { FadeInSection, StaggerGroup, StaggerItem, TextReveal } from "@/components/animation";
import { fullAddress, site } from "@/lib/site";

const title = "Privacy Policy";
const description = "How GEMSHINE INFOTECH handles information you share through this website.";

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
    { "@type": "ListItem", position: 2, name: "Privacy Policy", item: `${site.url}/privacy/` },
  ],
};

const sections: [string, string][] = [
  ["Information you give us", "When you use a contact or business enquiry form, you may share your name, email address, phone number, company name, the service you need, your timeline and your message. You can also contact us by phone, email or WhatsApp."],
  ["How the forms send information", process.env.NEXT_PUBLIC_FORM_ENDPOINT ? "Form details are sent to a form-handling service, which passes them to us. Choosing WhatsApp opens WhatsApp with your message filled in." : "This website does not store form entries. Choosing email opens your own email app, and choosing WhatsApp opens WhatsApp, with your message filled in. We receive it only when you send it."],
  ["How we use it", "We use your information to respond to your enquiry, discuss and provide the services you request, and keep related business records. We do not sell your personal information."],
  ["Third-party services", "The contact section includes an embedded Google Map. Loading it connects your browser to Google, which may collect information and use cookies under its own privacy policy. Email, WhatsApp, social networks and our website host also operate under their own policies and may keep technical logs."],
  ["Cookies and analytics", "This website's own code does not set advertising or analytics cookies."],
  ["Keeping and protecting information", "We keep enquiry information only as long as needed for the purposes above or as the law requires, and take reasonable steps to protect it. No method of transmission or storage is completely secure."],
  ["Your choices", "You may ask to see, correct or delete the personal information you have shared with us, or withdraw your consent to further contact, subject to applicable law."],
  ["Changes to this policy", "We may update this policy. The latest version and its date will appear on this page."],
];

export default function Privacy() {
  return (
    <main id="main" className="relative overflow-hidden bg-[#050B18] pb-16 pt-24 sm:pb-24 sm:pt-32 lg:pt-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c") }} />
      <div className="wrap !max-w-3xl">
        <FadeInSection y={20}>
          <p className="eyebrow">Legal &amp; Compliance</p>
          <TextReveal as="h1" scrollTriggered={false} delay={0.08} className="h2 mt-4">
            Privacy Policy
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
            <h2 className="text-lg font-semibold text-white sm:text-xl">Contact</h2>
            <p className="lead mt-2.5 text-sm sm:text-base">{site.name}, {fullAddress} Email <a className="break-words text-cyan underline" href={`mailto:${site.email}`}>{site.email}</a> or call <a className="whitespace-nowrap text-cyan underline" href={site.phoneHref}>{site.phone}</a>.</p>
          </StaggerItem>
          <StaggerItem className="rounded-xl border border-white/10 bg-[#0B1730]/75 px-4 py-3 text-xs leading-relaxed text-[#94A3B8]">
            Note: This policy reflects the website&apos;s current technical behaviour. If you connect an external form provider, analytics script, or CRM before launch, update this page and have it reviewed for applicable legal requirements.
          </StaggerItem>
        </StaggerGroup>
      </div>
    </main>
  );
}
