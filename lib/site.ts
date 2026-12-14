/** Single place to edit business details. */
export const site = {
  name: "GEMSHINE INFOTECH",
  legalLine: "GEMSHINE INFOTECH – Integrated IT & Business Solutions",
  positioning: "Integrated IT & Business Solutions",
  tagline: "Transforming Businesses Through Innovative Technology Solutions.",
  supportTagline: "Your Trusted Partner in Digital Excellence.",
  url: (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://new.gemshine.tech").replace(/\/+$/, ""),
  address: {
    street: "Kamaraj Road, Satchiyapuram (Near Ragland School)",
    city: "Sivakasi",
    region: "Tamil Nadu",
    postal: "626123",
    country: "India",
  },
  phone: "+91 89460 45544",
  phoneHref: "tel:+918946045544",
  email: "info@gemshine.tech",
  whatsapp: "918946045544",
  mapQuery: "9.466643359159447,77.78327374450062",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d623.4234994225335!2d77.78327374450062!3d9.466643359159447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06cfe206a903cf%3A0x32f82816124ebec9!2sGemShine%20Infotech!5e1!3m2!1sen!2sin!4v1796466694448!5m2!1sen!2sin",
  /** Paste full profile URLs. An empty value keeps the icon visible but unlinked. */
  social: { linkedin: "https://www.linkedin.com/in/gemshine-infotech-464a98417/", instagram: "https://www.instagram.com/gemshine03/", facebook: "https://www.facebook.com/profile.php?id=61594256481758" },
};

/** Animated counters appear only when you add VERIFIED figures here, e.g. { value: 5, suffix: "", label: "Service areas" } */
export const verifiedStats: { value: number; suffix: string; label: string }[] = [];

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postal}, ${site.address.country}.`;
export const whatsappUrl = (text = "Hello GEMSHINE INFOTECH, I would like to know more about your services.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { label: "Home", id: "home" },
  { label: "About Us", id: "about" },
  { label: "Services", id: "services" },
  { label: "Why GEMSHINE INFOTECH", id: "why" },
  { label: "Contact", id: "contact" },
];

export const services = [
  { key: "security", slug: "it-support-cyber-security-audit", href: "/services/it-support-cyber-security-audit/", title: "IT Support & Cyber Security Audit", items: ["IT Infrastructure Support", "Network Security", "Cyber Security Auditing", "System Administration", "IT Consultation", "Email Security & Phishing Attacks"] },
  { key: "web", slug: "web-development", href: "/services/web-development/", title: "Web Development", items: ["Corporate Website Development", "E-commerce Development", "Responsive Web Design", "Website Maintenance", "Custom Web Solutions"] },
  { key: "marketing", slug: "digital-marketing-brand-promotion", href: "/services/digital-marketing-brand-promotion/", title: "Digital Marketing & Brand Promotion", items: ["Digital Marketing", "Social Media Management", "Search Engine Optimization", "Brand Identity", "Online Promotion"] },
  { key: "mobile", slug: "mobile-app-development", href: "/services/mobile-app-development/", title: "Mobile App Development", items: ["Android & iOS App Development", "Cross-Platform Apps (React Native / Flutter)", "Mobile UI/UX Design", "API & Backend Integration", "App Store Launch & Maintenance"] },
  // { key: "iso", slug: "iso-certification-assistance", href: "/services/iso-certification-assistance/", title: "ISO Certification Assistance", items: ["ISO Certification Application Support", "Documentation Assistance", "Compliance Preparation", "Management System Documentation"] },
  // { key: "policy", slug: "policy-documentation-support", href: "/services/policy-documentation-support/", title: "Policy & Documentation Support", items: ["IT Policy Creation", "Information Security Policies", "Company Documentation", "Standard Operating Procedures (SOP)", "Business Process Documentation"] },
] as const;
export type ServiceKey = (typeof services)[number]["key"];
