import type { StaticImageData } from "next/image";
import digitalMarketingImg from "@/assets/digital-marketing.png";
import mobileImg from "@/assets/mobile.png";
import ogImg from "@/assets/og.png";
import shieldImg from "@/assets/shield.png";
import webDevImg from "@/assets/website-development.png";

export type ProjectFilterCategory = "All" | "Web" | "Mobile" | "E-Commerce" | "Software";

export const projectFilterCategories: ProjectFilterCategory[] = [
  "All",
  "Web",
  "Mobile",
  "E-Commerce",
  "Software",
];

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  filterCategory: Exclude<ProjectFilterCategory, "All">;
  industryCategory: string;
  shortDescription: string;
  techStack: string[];
  thumbnail: StaticImageData;
  thumbnailAlt: string;
  relatedServiceHref: string;
  relatedServiceLabel: string;
  overview: string;
  challenge: string;
  solutionArchitecture: string[];
  deliverables: string[];
}

/**
 * Verified solution architectures & practice case studies grounded strictly
 * in Gemshine Infotech's documented service offerings and real project assets.
 * Do not add unverified client names or fabricated numerical outcomes.
 */
export const projectCaseStudies: ProjectCaseStudy[] = [
  {
    slug: "corporate-web-platform-architecture",
    title: "Corporate Web Platform & Digital Headquarters",
    filterCategory: "Web",
    industryCategory: "Web Development",
    shortDescription:
      "Multi-page responsive corporate architecture with structured service discovery, technical SEO foundations, and secure enquiry routing.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Technical SEO"],
    thumbnail: webDevImg,
    thumbnailAlt: "Corporate web platform architecture preview",
    relatedServiceHref: "/services/web-development/",
    relatedServiceLabel: "Explore Web Development",
    overview:
      "Designed as a fast, accessible digital headquarters for service and B2B organizations needing clear product positioning, rapid mobile performance, and frictionless enquiry capture.",
    challenge:
      "Growing businesses often rely on slow, fragmented sites with poor mobile layout structure, missing metadata, and unsecured contact forms that lose qualified leads.",
    solutionArchitecture: [
      "Built mobile-first responsive page layouts engineered for 320px through widescreen desktop viewports.",
      "Configured clean semantic URLs, OpenGraph metadata, JSON-LD structured data, XML sitemap, and robots directives.",
      "Implemented validated enquiry forms with direct email and WhatsApp handoff channels plus HTTPS-ready security headers.",
    ],
    deliverables: [
      "Responsive production website across desktop, tablet, and mobile",
      "Technical SEO & structured metadata setup",
      "Validated enquiry workflow & map integration",
      "Ongoing maintenance and backup readiness plan",
    ],
  },
  {
    slug: "cross-platform-business-mobile-app",
    title: "Cross-Platform Business & Operations App",
    filterCategory: "Mobile",
    industryCategory: "Mobile Applications",
    shortDescription:
      "Unified Android and iOS mobile application architecture connecting customer workflows and internal teams with real-time backend APIs.",
    techStack: ["React Native / Flutter", "REST APIs", "Push Notifications", "Android & iOS"],
    thumbnail: mobileImg,
    thumbnailAlt: "Cross-platform mobile application preview",
    relatedServiceHref: "/services/mobile-app-development/",
    relatedServiceLabel: "Explore Mobile App Development",
    overview:
      "A shared-codebase mobile platform blueprint enabling organizations to launch consistent Android and iOS experiences for customer ordering, booking, or field operations.",
    challenge:
      "Maintaining separate native codebases increases engineering overhead, while unoptimized mobile workflows cause high user drop-off and out-of-sync operational records.",
    solutionArchitecture: [
      "Engineered a single unified cross-platform codebase targeting both Google Play Store and Apple App Store.",
      "Integrated secure token-based authentication, REST/JSON API sync, and Firebase push notifications.",
      "Applied permission minimization, encrypted HTTPS transport, and thumb-friendly mobile UI/UX patterns.",
    ],
    deliverables: [
      "Signed Android & iOS production builds",
      "Synchronized backend API & admin dashboard integration",
      "App Store & Play Store listing and submission support",
      "Post-launch OS compatibility and maintenance plan",
    ],
  },
  {
    slug: "ecommerce-storefront-catalog-system",
    title: "Scalable E-Commerce Storefront & Catalog System",
    filterCategory: "E-Commerce",
    industryCategory: "E-Commerce",
    shortDescription:
      "Structured online storefront with category filtering, variant pricing, GST/tax workflows, and mobile-optimized checkout journeys.",
    techStack: ["E-Commerce Architecture", "Payment Gateway", "GST / Tax Rules", "Responsive UI"],
    thumbnail: ogImg,
    thumbnailAlt: "E-Commerce storefront architecture preview",
    relatedServiceHref: "/services/web-development/#web-design-build",
    relatedServiceLabel: "Explore E-Commerce Development",
    overview:
      "Built for retail and wholesale merchants transitioning to a dependable 24/7 online sales channel with organized inventory and streamlined checkout.",
    challenge:
      "Manual order handling via phone or messaging creates catalog confusion, pricing errors, and slow checkout experiences on mobile networks.",
    solutionArchitecture: [
      "Structured multi-level product catalogs with category filters, product variants, and clear pricing rules.",
      "Integrated payment gateways, GST/tax calculation workflows, and automated order status notifications.",
      "Optimized product media and checkout interactions for fast loading on mobile connections.",
    ],
    deliverables: [
      "Filterable product catalog & variant management",
      "Secure payment gateway & tax workflow integration",
      "Mobile-first cart and checkout experience",
      "Inventory & order tracking admin workflow",
    ],
  },
  {
    slug: "enterprise-cyber-audit-automation-suite",
    title: "Enterprise Security Audit & Infrastructure Hardening",
    filterCategory: "Software",
    industryCategory: "Enterprise Software",
    shortDescription:
      "Comprehensive infrastructure audit, firewall hardening, RBAC governance, and email authentication system for resilient business operations.",
    techStack: ["Security Auditing", "Network Hardening", "SPF / DKIM / DMARC", "RBAC Governance"],
    thumbnail: shieldImg,
    thumbnailAlt: "Enterprise cybersecurity audit and hardening visual",
    relatedServiceHref: "/services/it-support-cyber-security-audit/",
    relatedServiceLabel: "Explore Security Auditing",
    overview:
      "A structured security assessment and infrastructure hardening engagement combining endpoint governance, network segmentation, and phishing resilience.",
    challenge:
      "Overlooked firewall rules, unpatched endpoints, shared credentials, and unverified email domains expose growing teams to avoidable operational and phishing risks.",
    solutionArchitecture: [
      "Conducted endpoint, server, Active Directory / Workspace RBAC, and open-port posture inspections.",
      "Enforced VLAN segmentation, WPA2/WPA3 wireless hardening, encrypted VPN access, and MFA policies.",
      "Configured SPF, DKIM, and DMARC domain records alongside verified backup and recovery readiness.",
    ],
    deliverables: [
      "Risk-ranked executive & technical audit report",
      "Network perimeter & access control hardening guide",
      "Email authentication scorecard & anti-phishing checks",
      "Ongoing IT administration & patch management plan",
    ],
  },
  {
    slug: "custom-quotation-workflow-automation",
    title: "Custom Quotation Portal & Business Automation",
    filterCategory: "Software",
    industryCategory: "Business Automation",
    shortDescription:
      "Tailored internal portal and automated enquiry-to-quotation system connecting web intake, role-based admin dashboards, and CRM workflows.",
    techStack: ["TypeScript", "Custom Web Portal", "API Automation", "Role-Based Admin"],
    thumbnail: digitalMarketingImg,
    thumbnailAlt: "Business automation and custom portal architecture preview",
    relatedServiceHref: "/services/web-development/#custom-and-maintenance",
    relatedServiceLabel: "Explore Custom Web Solutions",
    overview:
      "Designed for operations teams replacing spreadsheet tracking and manual follow-ups with purpose-built internal web software and automated notifications.",
    challenge:
      "Disconnected spreadsheets and manual email routing slow down quotation turnaround and make record auditing difficult across teams.",
    solutionArchitecture: [
      "Built custom enquiry intake and quotation management dashboards tailored to internal approval steps.",
      "Connected REST APIs to route alerts across email and messaging channels with validated records.",
      "Implemented role-based admin access controls and clean maintainable TypeScript architecture.",
    ],
    deliverables: [
      "Role-based admin dashboard & quotation workflow",
      "Automated enquiry routing & CRM/API integration",
      "Validated input handling & audit-friendly records",
      "Documentation & team onboarding support",
    ],
  },
];

export const projectSlugs = projectCaseStudies.map((p) => p.slug);

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projectCaseStudies.find((p) => p.slug === slug);
}
