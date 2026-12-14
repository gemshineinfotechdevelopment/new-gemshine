import type { StaticImageData } from "next/image";

export interface TestimonialItem {
  id: string;
  feedback: string;
  clientName: string;
  designation: string;
  companyName: string;
  serviceArea: string;
  avatar?: StaticImageData | string;
  isPlaceholder?: boolean;
}

/**
 * Add ONLY verified, authentic client testimonials here before publishing.
 * While empty, the carousel displays clearly labeled placeholder slots so
 * no fabricated quotes, names, or ratings are ever presented as real reviews.
 */
export const verifiedTestimonials: TestimonialItem[] = [];

export const testimonialPlaceholders: TestimonialItem[] = [
  {
    id: "placeholder-security-audit",
    feedback:
      "Placeholder for verified client feedback regarding IT Support & Cyber Security Audit engagements, network hardening, and actionable risk reporting.",
    clientName: "Client Name Placeholder",
    designation: "Designation Placeholder",
    companyName: "Company Name Placeholder",
    serviceArea: "Cyber Security Audit",
    isPlaceholder: true,
  },
  {
    id: "placeholder-web-platform",
    feedback:
      "Placeholder for verified client feedback highlighting corporate website architecture, responsive user experience, and technical SEO delivery.",
    clientName: "Client Name Placeholder",
    designation: "Designation Placeholder",
    companyName: "Company Name Placeholder",
    serviceArea: "Web Development",
    isPlaceholder: true,
  },
  {
    id: "placeholder-mobile-app",
    feedback:
      "Placeholder for verified client feedback covering cross-platform Android and iOS application launches, API integration, and ongoing maintenance.",
    clientName: "Client Name Placeholder",
    designation: "Designation Placeholder",
    companyName: "Company Name Placeholder",
    serviceArea: "Mobile App Development",
    isPlaceholder: true,
  },
  {
    id: "placeholder-it-infrastructure",
    feedback:
      "Placeholder for verified client feedback on ongoing IT infrastructure administration, system reliability, and responsive technical consultation.",
    clientName: "Client Name Placeholder",
    designation: "Designation Placeholder",
    companyName: "Company Name Placeholder",
    serviceArea: "IT Infrastructure Support",
    isPlaceholder: true,
  },
];
