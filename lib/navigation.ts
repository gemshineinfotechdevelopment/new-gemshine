export type NavDropdownKey = "services" | "solutions" | "resources";

export type NavIconName =
  | "shieldCheck"
  | "network"
  | "globe"
  | "smartphone"
  | "megaphone"
  | "cpu"
  | "layers"
  | "lock"
  | "compass"
  | "fileText"
  | "shieldAlert"
  | "bookOpen"
  | "messageSquare"
  | "sparkles";

export interface MegaMenuLinkItem {
  title: string;
  description: string;
  href: string;
  icon: NavIconName;
  badge?: string;
}

export interface MegaMenuColumn {
  heading: string;
  items: MegaMenuLinkItem[];
}

export interface MegaMenuFeatured {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export interface MegaMenuConfig {
  key: NavDropdownKey;
  label: string;
  summary: string;
  columns: MegaMenuColumn[];
  featured?: MegaMenuFeatured;
}

export interface TopNavItem {
  id: string;
  label: string;
  href: string;
  dropdownKey?: NavDropdownKey;
  anchorId?: string;
  fallbackAnchorId?: string;
}

export const topNavItems: TopNavItem[] = [
  { id: "home", label: "Home", href: "/#home", anchorId: "home" },
  { id: "about", label: "About Us", href: "/#about", anchorId: "about" },
  {
    id: "services",
    label: "Services",
    href: "/#services",
    anchorId: "services",
    dropdownKey: "services",
  },
  {
    id: "solutions",
    label: "Solutions",
    href: "/#why",
    anchorId: "why",
    dropdownKey: "solutions",
  },
  {
    id: "projects",
    label: "Projects",
    href: "/#projects",
    anchorId: "projects",
    fallbackAnchorId: "services",
  },
  {
    id: "resources",
    label: "Resources",
    href: "/#about",
    dropdownKey: "resources",
  },
  { id: "contact", label: "Contact Us", href: "/#contact", anchorId: "contact" },
];

export const megaMenus: Record<NavDropdownKey, MegaMenuConfig> = {
  services: {
    key: "services",
    label: "Services",
    summary: "End-to-end cybersecurity auditing, infrastructure engineering, and digital product delivery.",
    columns: [
      {
        heading: "Security & Infrastructure",
        items: [
          {
            title: "IT Support & Cyber Security Audit",
            description: "Proactive vulnerability assessments, system administration, and email defense.",
            href: "/services/it-support-cyber-security-audit/",
            icon: "shieldCheck",
            badge: "Core",
          },
          {
            title: "Network & Phishing Defense",
            description: "Firewall hardening, access control reviews, and phishing resilience.",
            href: "/services/it-support-cyber-security-audit/#cybersecurity-audit",
            icon: "network",
          },
        ],
      },
      {
        heading: "Software & Growth",
        items: [
          {
            title: "Web Development",
            description: "High-speed corporate websites, e-commerce storefronts, and custom web apps.",
            href: "/services/web-development/",
            icon: "globe",
          },
          {
            title: "Mobile App Development",
            description: "Native Android/iOS and cross-platform React Native & Flutter applications.",
            href: "/services/mobile-app-development/",
            icon: "smartphone",
          },
          {
            title: "Digital Marketing & Brand Promotion",
            description: "Technical SEO, social presence management, and targeted brand campaigns.",
            href: "/services/digital-marketing-brand-promotion/",
            icon: "megaphone",
          },
        ],
      },
    ],
    featured: {
      eyebrow: "Security-First Delivery",
      title: "Book a Technical & Security Audit",
      description:
        "Get a clear risk-prioritized roadmap across your network, email posture, and web infrastructure.",
      ctaLabel: "Schedule Assessment",
      href: "/#contact",
      secondaryLabel: "View all services",
      secondaryHref: "/#services",
    },
  },
  solutions: {
    key: "solutions",
    label: "Solutions",
    summary: "Integrated technology architectures tailored for growing and security-conscious enterprises.",
    columns: [
      {
        heading: "Security & Resilience",
        items: [
          {
            title: "Enterprise Cyber Defense",
            description: "Protect critical endpoints, servers, and communication channels against modern threats.",
            href: "/services/it-support-cyber-security-audit/",
            icon: "lock",
            badge: "Recommended",
          },
          {
            title: "Zero-Gap IT Operations",
            description: "Structured monitoring, patching, and practical IT consultation for business continuity.",
            href: "/#why",
            icon: "cpu",
          },
        ],
      },
      {
        heading: "Digital Modernization",
        items: [
          {
            title: "Custom Web & E-Commerce Platforms",
            description: "Scalable full-stack digital storefronts and automated business portals.",
            href: "/services/web-development/",
            icon: "layers",
          },
          {
            title: "Connected Mobile Ecosystems",
            description: "Customer and operations mobile apps synced securely with backend APIs.",
            href: "/services/mobile-app-development/",
            icon: "sparkles",
          },
        ],
      },
    ],
    featured: {
      eyebrow: "Integrated Stack",
      title: "Why Businesses Choose Gemshine",
      description:
        "One engineering partner uniting cybersecurity, infrastructure reliability, and digital product execution.",
      ctaLabel: "Explore Enterprise Advantage",
      href: "/#why",
      secondaryLabel: "Request custom quote",
      secondaryHref: "/#contact",
    },
  },
  resources: {
    key: "resources",
    label: "Resources",
    summary: "Company overview, engagement frameworks, compliance documentation, and direct support channels.",
    columns: [
      {
        heading: "Company & Methodology",
        items: [
          {
            title: "About Gemshine Infotech",
            description: "Our mission, vision, and engineering culture based in Sivakasi, Tamil Nadu.",
            href: "/#about",
            icon: "compass",
          },
          {
            title: "Security Audit Walkthrough",
            description: "Inspect our 4-phase audit workflow, deliverables, and reporting standards.",
            href: "/services/it-support-cyber-security-audit/",
            icon: "bookOpen",
          },
          {
            title: "Direct Consultation Channel",
            description: "Connect with our team via secure enquiry form, phone, email, or WhatsApp.",
            href: "/#contact",
            icon: "messageSquare",
          },
        ],
      },
      {
        heading: "Governance & Compliance",
        items: [
          {
            title: "Privacy Policy",
            description: "Transparent details on how enquiry data and third-party embeds are handled.",
            href: "/privacy/",
            icon: "shieldAlert",
          },
          {
            title: "Terms & Conditions",
            description: "Website usage terms, intellectual property, and service engagement guidelines.",
            href: "/terms/",
            icon: "fileText",
          },
        ],
      },
    ],
  },
};
