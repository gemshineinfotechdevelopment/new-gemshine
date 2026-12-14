import type { StaticImageData } from "next/image";
import digitalMarketingImg from "@/assets/digital-marketing.png";
import logoImg from "@/assets/logo.webp";
import mobileImg from "@/assets/mobile.png";
import shieldImg from "@/assets/shield.png";
import webDevImg from "@/assets/website-development.png";

export type PartnershipCategory =
  | "Trusted Clients"
  | "Technology Partners"
  | "Strategic Collaborations";

export interface PartnerCategoryMeta {
  id: PartnershipCategory;
  title: PartnershipCategory;
  summary: string;
}

export interface MarqueeLogoItem {
  id: string;
  name: string;
  category: PartnershipCategory;
  /** Actual project/company image asset when available; omitted for clearly labeled placeholders. */
  asset?: StaticImageData;
  isPlaceholder: boolean;
  subtitle: string;
}

export const partnershipCategories: PartnerCategoryMeta[] = [
  {
    id: "Trusted Clients",
    title: "Trusted Clients",
    summary: "Organizations relying on our cybersecurity audits, infrastructure support, and custom software.",
  },
  {
    id: "Technology Partners",
    title: "Technology Partners",
    summary: "Verified core engineering practices and platform capabilities powering resilient deployments.",
  },
  {
    id: "Strategic Collaborations",
    title: "Strategic Collaborations",
    summary: "Long-term advisory, digital growth, and cross-functional technology alliances.",
  },
];

export const marqueeRowOne: MarqueeLogoItem[] = [
  {
    id: "gemshine-brand",
    name: "GEMSHINE INFOTECH",
    category: "Technology Partners",
    asset: logoImg,
    isPlaceholder: false,
    subtitle: "Core Platform",
  },
  {
    id: "client-slot-1",
    name: "Client Logo Placeholder",
    category: "Trusted Clients",
    isPlaceholder: true,
    subtitle: "Enterprise Client Slot",
  },
  {
    id: "security-practice",
    name: "Cyber Security Audit",
    category: "Technology Partners",
    asset: shieldImg,
    isPlaceholder: false,
    subtitle: "Defense Practice",
  },
  {
    id: "collab-slot-1",
    name: "Collaboration Placeholder",
    category: "Strategic Collaborations",
    isPlaceholder: true,
    subtitle: "Strategic Alliance Slot",
  },
  {
    id: "web-practice",
    name: "Web Engineering",
    category: "Technology Partners",
    asset: webDevImg,
    isPlaceholder: false,
    subtitle: "Platform Asset",
  },
  {
    id: "client-slot-2",
    name: "Client Logo Placeholder",
    category: "Trusted Clients",
    isPlaceholder: true,
    subtitle: "Healthcare & SME Slot",
  },
];

export const marqueeRowTwo: MarqueeLogoItem[] = [
  {
    id: "mobile-practice",
    name: "Mobile Platforms",
    category: "Technology Partners",
    asset: mobileImg,
    isPlaceholder: false,
    subtitle: "App Engineering",
  },
  {
    id: "partner-slot-1",
    name: "Partner Logo Placeholder",
    category: "Technology Partners",
    isPlaceholder: true,
    subtitle: "Cloud & Security Partner",
  },
  {
    id: "marketing-practice",
    name: "Brand & Growth",
    category: "Strategic Collaborations",
    asset: digitalMarketingImg,
    isPlaceholder: false,
    subtitle: "Digital Visibility",
  },
  {
    id: "client-slot-3",
    name: "Client Logo Placeholder",
    category: "Trusted Clients",
    isPlaceholder: true,
    subtitle: "Commerce & Retail Slot",
  },
  {
    id: "gemshine-core-2",
    name: "GEMSHINE INFOTECH",
    category: "Strategic Collaborations",
    asset: logoImg,
    isPlaceholder: false,
    subtitle: "Advisory & Support",
  },
  {
    id: "collab-slot-2",
    name: "Collaboration Placeholder",
    category: "Strategic Collaborations",
    isPlaceholder: true,
    subtitle: "Compliance & ISO Slot",
  },
];
