import type { ServiceKey } from "./site";

export type DetailIcon =
  | "activity"
  | "award"
  | "barChart"
  | "bookOpen"
  | "briefcase"
  | "clipboardCheck"
  | "code2"
  | "compass"
  | "fileCheck2"
  | "fileText"
  | "globe"
  | "headset"
  | "layers"
  | "layout"
  | "lock"
  | "mail"
  | "mailWarning"
  | "megaphone"
  | "network"
  | "penTool"
  | "rocket"
  | "search"
  | "server"
  | "settings2"
  | "share2"
  | "shieldAlert"
  | "shieldCheck"
  | "shoppingBag"
  | "smartphone"
  | "sparkles"
  | "target"
  | "users"
  | "wrench";

export type ServiceCapability = {
  title: string;
  icon: DetailIcon;
  summary: string;
  includes: string[];
  outcome: string;
};

export type ServiceSection = {
  id: string;
  eyebrow: string;
  title: string;
  lead: string;
  capabilities: ServiceCapability[];
};

export type ServiceStep = {
  n: string;
  title: string;
  icon: DetailIcon;
  desc: string;
};

export type ServiceDeliverable = {
  icon: DetailIcon;
  title: string;
  text: string;
};

export type ServiceFaq = {
  q: string;
  a: string;
};

export type ServiceDetailContent = {
  slug: string;
  key: ServiceKey;
  title: string;
  metaDescription: string;
  eyebrow: string;
  eyebrowIcon: DetailIcon;
  heroSummary: string;
  primaryCtaLabel: string;
  whatsappText: string;
  showcaseTitle: string;
  showcasePillars: { label: string; text: string }[];
  sections: [ServiceSection, ServiceSection];
  processTitle: string;
  processLead: string;
  steps: ServiceStep[];
  deliverablesLead: string;
  deliverables: ServiceDeliverable[];
  faqLead: string;
  faqs: ServiceFaq[];
  enquiryTitle: string;
  enquiryLead: string;
};

export const serviceDetails: Record<string, ServiceDetailContent> = {
  "it-support-cyber-security-audit": {
    slug: "it-support-cyber-security-audit",
    key: "security",
    title: "IT Support & Cyber Security Audit",
    metaDescription:
      "Detailed IT infrastructure support, system administration, IT consultation, network security, cyber security auditing, and email/phishing protection by GEMSHINE INFOTECH in Sivakasi, Tamil Nadu.",
    eyebrow: "Core Service Deep Dive",
    eyebrowIcon: "shieldCheck",
    heroSummary:
      "Keep your day-to-day technology running smoothly while uncovering hidden security vulnerabilities before attackers do. GEMSHINE INFOTECH combines dependable IT infrastructure support and system administration with comprehensive network, endpoint, and email security auditing.",
    primaryCtaLabel: "Request an Audit or Support",
    whatsappText: "Hello GEMSHINE INFOTECH, I would like to discuss IT Support & Cyber Security Audit services.",
    showcaseTitle: "Two Disciplines, One Integrated Shield",
    showcasePillars: [
      { label: "IT Support", text: "Infrastructure care, system administration, patching, backups & IT consulting." },
      { label: "Security Audit", text: "Risk-ranked audits, firewall & network hardening, email & phishing defense." },
    ],
    sections: [
      {
        id: "it-support",
        eyebrow: "Part 01 · Operations & Reliability",
        title: "IT Support & Infrastructure Management",
        lead: "Productivity depends on systems that work consistently. We manage your hardware, user accounts, servers, and IT decisions so your team stays focused on business—not troubleshooting.",
        capabilities: [
          {
            title: "IT Infrastructure Support",
            icon: "server",
            summary:
              "End-to-end care for workstations, servers, local networks, and office hardware so your team can work without recurring technical interruptions.",
            includes: [
              "Desktop, laptop, server, and peripheral troubleshooting (remote & on-site)",
              "LAN, switching, and office Wi-Fi performance optimization",
              "Preventive hardware health checks and storage/capacity monitoring",
              "Structured backup verification and disaster-recovery readiness",
            ],
            outcome: "Higher uptime, faster issue resolution, and dependable daily operations.",
          },
          {
            title: "System Administration",
            icon: "settings2",
            summary:
              "Structured management of user identities, operating systems, cloud workspaces, and access permissions across your organization.",
            includes: [
              "User onboarding/offboarding and role-based access control (RBAC)",
              "Active Directory, Microsoft 365, and Google Workspace administration",
              "Scheduled OS, browser, and third-party software patch management",
              "Software licensing, device inventory tracking, and endpoint standardization",
            ],
            outcome: "Clean, auditable access control where every user and device stays updated.",
          },
          {
            title: "IT Consultation",
            icon: "compass",
            summary:
              "Practical technology guidance aligned with your business goals, team size, budget, and future growth plans.",
            includes: [
              "Infrastructure modernization and cloud migration planning",
              "Hardware, firewall, and software procurement recommendations",
              "Technology gap reviews for growing teams and multi-branch setups",
              "Alignment with ISO readiness and internal IT policy standards",
            ],
            outcome: "Confident technology investments without unnecessary complexity or overspending.",
          },
        ],
      },
      {
        id: "cybersecurity-audit",
        eyebrow: "Part 02 · Assessment & Hardening",
        title: "Cyber Security Auditing & Threat Defense",
        lead: "Most breaches happen through overlooked misconfigurations, unpatched systems, weak access controls, or convincing phishing emails. Our audit pinpoints those exact gaps and gives you a clear plan to close them.",
        capabilities: [
          {
            title: "Cyber Security Auditing",
            icon: "shieldAlert",
            summary:
              "A thorough security posture review across endpoints, servers, cloud accounts, and internal workflows to uncover hidden vulnerabilities.",
            includes: [
              "Configuration review of workstations, servers, and admin consoles",
              "Vulnerability scanning and exposed service / open-port inspection",
              "Password policy, multi-factor authentication (MFA), and privilege review",
              "Risk-ranked audit report (Critical, High, Medium, Low) with practical fixes",
            ],
            outcome: "Clear visibility into your real cyber risks and a prioritized remediation plan.",
          },
          {
            title: "Network Security",
            icon: "network",
            summary:
              "Hardening your wired, wireless, and remote-access boundaries to block unauthorized access and stop threats from spreading internally.",
            includes: [
              "Firewall rule audits, unnecessary port closure, and firmware checks",
              "Network segmentation separating corporate, guest, and IoT/CCTV traffic",
              "Secure Wi-Fi encryption (WPA2/WPA3) and router/access-point hardening",
              "Encrypted VPN and remote-work access configuration reviews",
            ],
            outcome: "A resilient network perimeter with controlled internal traffic and safer remote access.",
          },
          {
            title: "Email Security & Phishing Attacks",
            icon: "mailWarning",
            summary:
              "Protecting your business communication from spoofing, credential theft, invoice fraud, and malicious attachments.",
            includes: [
              "SPF, DKIM, and DMARC authentication setup and verification",
              "Anti-spam, attachment sandboxing, and suspicious-link filtering checks",
              "Mailbox forwarding rule inspection and compromised-account checks",
              "Phishing awareness guidance and incident steps for employees",
            ],
            outcome: "Stronger defense against business email compromise (BEC) and phishing attacks.",
          },
        ],
      },
    ],
    processTitle: "How Our Engagement Works",
    processLead: "A structured, zero-disruption workflow from initial discovery to long-term resilience.",
    steps: [
      {
        n: "01",
        title: "SCOPING & DISCOVERY",
        icon: "activity",
        desc: "We map your devices, servers, network architecture, cloud workspaces, user roles, and critical business systems without disrupting daily work.",
      },
      {
        n: "02",
        title: "DEEP AUDIT & DIAGNOSTICS",
        icon: "shieldCheck",
        desc: "We inspect firewall rules, endpoint security, patch levels, backup integrity, access privileges, and email authentication controls.",
      },
      {
        n: "03",
        title: "REPORT & ACTION PLAN",
        icon: "fileCheck2",
        desc: "You receive a clear, non-jargon executive summary alongside a prioritized technical remediation roadmap tailored to your environment.",
      },
      {
        n: "04",
        title: "HARDENING & SUPPORT",
        icon: "headset",
        desc: "Our team helps resolve identified gaps, enforce security policies, and provide ongoing IT administration and periodic follow-up audits.",
      },
    ],
    deliverablesLead: "Practical documentation, clear risk scoring, and hands-on technical support—not vague checklists.",
    deliverables: [
      {
        icon: "clipboardCheck",
        title: "Risk-Prioritized Audit Report",
        text: "Every finding categorized by severity and business impact, with step-by-step remediation guidance.",
      },
      {
        icon: "network",
        title: "Network & Access Review",
        text: "Clear recommendations for firewall hardening, Wi-Fi segmentation, VPN security, and least-privilege permissions.",
      },
      {
        icon: "mail",
        title: "Email Authentication Scorecard",
        text: "Verification of SPF, DKIM, and DMARC records plus anti-phishing configuration checks for your business domain.",
      },
      {
        icon: "lock",
        title: "Endpoint & Backup Readiness",
        text: "Assessment of OS patching, antivirus/EDR coverage, encryption, and verified backup recovery capability.",
      },
      {
        icon: "users",
        title: "Staff Awareness Checklist",
        text: "Practical, easy-to-follow rules your staff can use immediately to spot phishing links and social engineering.",
      },
      {
        icon: "server",
        title: "Ongoing IT Support Plan",
        text: "Optional continuous helpdesk, system administration, and scheduled security health checks as your business grows.",
      },
    ],
    faqLead: "Common questions about our IT support engagements and cybersecurity audits.",
    faqs: [
      {
        q: "Will a cyber security audit disrupt our daily business operations?",
        a: "No. Discovery, configuration reviews, and passive assessments run without taking your systems offline. Any active changes or hardening steps are scheduled at a convenient time with your team.",
      },
      {
        q: "What is the difference between IT Support and a Cyber Security Audit?",
        a: "IT Support keeps your computers, servers, networks, and software running smoothly every day. A Cyber Security Audit independently tests and inspects those systems, networks, and email controls to uncover security blind spots, misconfigurations, and compliance gaps.",
      },
      {
        q: "Do you help fix the vulnerabilities found during the audit?",
        a: "Yes. After delivering the audit report, GEMSHINE INFOTECH can either guide your internal IT staff through remediation or directly implement the fixes—from patching and firewall hardening to configuring SPF/DKIM/DMARC and MFA.",
      },
      {
        q: "Can small and medium-sized businesses benefit, or is this only for large enterprises?",
        a: "Small and mid-sized businesses are frequently targeted by phishing, ransomware, and weak remote-access setups precisely because they rarely have dedicated security teams. Our audit and support packages are right-sized for growing SMBs, offices, and industrial businesses.",
      },
      {
        q: "How does this connect with ISO certification and IT policy documentation?",
        a: "Security audits and system administration controls directly support information security management practices (such as ISO 27001 readiness) and pair seamlessly with GEMSHINE INFOTECH's Policy & Documentation and ISO Certification Assistance services.",
      },
    ],
    enquiryTitle: "Book Your IT Support or Security Audit",
    enquiryLead:
      "Tell us about your team size, devices, or security concerns. We provide on-site assistance in Sivakasi & across Tamil Nadu, as well as remote IT & audit support.",
  },

  "web-development": {
    slug: "web-development",
    key: "web",
    title: "Web Development",
    metaDescription:
      "Corporate website development, e-commerce platforms, responsive web design, custom web solutions, and website maintenance by GEMSHINE INFOTECH in Sivakasi, Tamil Nadu.",
    eyebrow: "Web Engineering & Digital Platforms",
    eyebrowIcon: "code2",
    heroSummary:
      "Your website is often the first place customers evaluate your credibility. GEMSHINE INFOTECH designs and builds fast, responsive, secure corporate websites, e-commerce stores, and custom web applications tailored to your business workflow.",
    primaryCtaLabel: "Start Your Web Project",
    whatsappText: "Hello GEMSHINE INFOTECH, I would like to discuss Web Development services for my business.",
    showcaseTitle: "Modern Web Architecture Built for Business",
    showcasePillars: [
      { label: "Design & UX", text: "Mobile-first responsive layouts, clear messaging, and conversion-focused journeys." },
      { label: "Engineering & Care", text: "Clean code, fast load times, secure hosting setup, and ongoing maintenance." },
    ],
    sections: [
      {
        id: "web-design-build",
        eyebrow: "Part 01 · Presence & Storefronts",
        title: "Websites & E-Commerce Built to Convert",
        lead: "From authoritative company websites to complete online storefronts, we craft digital experiences that look sharp on every screen and turn visitors into enquiries or orders.",
        capabilities: [
          {
            title: "Corporate Website Development",
            icon: "globe",
            summary:
              "Professional multi-page business websites designed to showcase your brand, capabilities, product catalogs, and contact channels clearly.",
            includes: [
              "Structured architecture for company profile, services, products & enquiries",
              "On-page SEO foundations (clean URLs, metadata, schema & sitemaps)",
              "Lead capture forms, WhatsApp integration & interactive location maps",
              "Accessibility-friendly typography, contrast, and semantic HTML structure",
            ],
            outcome: "A credible, high-performing digital headquarters that wins customer trust.",
          },
          {
            title: "E-Commerce Development",
            icon: "shoppingBag",
            summary:
              "Scalable online stores with intuitive product browsing, cart workflows, secure checkout, and easy catalog management.",
            includes: [
              "Product catalog organization with categories, filters, variants & pricing",
              "Payment gateway, GST/tax rules, and shipping workflow integration",
              "Order tracking, customer notifications, and inventory management support",
              "Mobile-optimized product galleries and friction-free checkout flow",
            ],
            outcome: "A dependable 24/7 sales channel ready to handle real customer orders smoothly.",
          },
          {
            title: "Responsive Web Design",
            icon: "layout",
            summary:
              "Adaptive interfaces engineered to render cleanly across smartphones, tablets, laptops, and widescreen desktops.",
            includes: [
              "Mobile-first grid systems and touch-friendly navigation controls",
              "Optimized images, modern formats (WebP), and fast first-paint delivery",
              "Consistent brand visual hierarchy, spacing, and interactive micro-feedback",
              "Cross-browser testing across Chrome, Safari, Edge, and mobile browsers",
            ],
            outcome: "Seamless user experience for visitors whether they browse on mobile or desktop.",
          },
        ],
      },
      {
        id: "custom-and-maintenance",
        eyebrow: "Part 02 · Custom Systems & Lifecycle",
        title: "Custom Web Solutions & Ongoing Care",
        lead: "Beyond launch day, growing businesses need tailored workflows, reliable updates, and proactive security so their website stays fast and dependable year-round.",
        capabilities: [
          {
            title: "Custom Web Solutions",
            icon: "code2",
            summary:
              "Tailored web portals, internal dashboards, booking systems, and business-specific tools built around how your organization actually operates.",
            includes: [
              "Custom enquiry portals, client dashboards, and quotation workflows",
              "REST/API integrations with CRMs, email services, and business tools",
              "Role-based admin panels for managing dynamic records and content",
              "Clean, maintainable TypeScript/React/Next.js codebase architecture",
            ],
            outcome: "Purpose-built web software that automates manual work and scales with your team.",
          },
          {
            title: "Website Maintenance",
            icon: "wrench",
            summary:
              "Ongoing technical upkeep, content updates, backups, and uptime monitoring so your site never falls behind or breaks silently.",
            includes: [
              "Regular content, product, banner, and page updates on request",
              "Scheduled backups, dependency updates, and broken-link checks",
              "SSL certificate monitoring, domain/DNS management, and hosting support",
              "Performance checks and rapid troubleshooting if issues arise",
            ],
            outcome: "Peace of mind knowing your website stays updated, backed up, and online.",
          },
          {
            title: "Performance, SEO & Web Security",
            icon: "shieldCheck",
            summary:
              "Security-conscious web engineering backed by GEMSHINE INFOTECH's IT and cybersecurity expertise—protecting both speed and data.",
            includes: [
              "HTTPS enforcement, security headers, and spam-protected forms",
              "Core Web Vitals tuning for fast loading on mobile networks",
              "Clean OpenGraph social previews and search-engine indexing setup",
              "Hardened deployment practices with minimal third-party bloat",
            ],
            outcome: "Faster pages, stronger search visibility, and lower exposure to common web attacks.",
          },
        ],
      },
    ],
    processTitle: "Our Web Development Process",
    processLead: "A transparent, milestone-driven build process from wireframes to launch and maintenance.",
    steps: [
      {
        n: "01",
        title: "REQUIREMENTS & STRUCTURE",
        icon: "search",
        desc: "We clarify your audience, business goals, required pages, integrations, and content structure before writing code.",
      },
      {
        n: "02",
        title: "UI/UX DESIGN & PROTOTYPE",
        icon: "layout",
        desc: "We craft a responsive layout aligned with your brand identity, clear call-to-actions, and intuitive mobile navigation.",
      },
      {
        n: "03",
        title: "DEVELOPMENT & TESTING",
        icon: "code2",
        desc: "We build with modern web standards, wire up forms/e-commerce/custom features, and test speed, responsiveness, and security.",
      },
      {
        n: "04",
        title: "LAUNCH & MAINTENANCE",
        icon: "rocket",
        desc: "We deploy to production with SSL, analytics/SEO setup, and provide ongoing updates, backups, and technical support.",
      },
    ],
    deliverablesLead: "Everything needed to launch confidently and keep your web presence performing over time.",
    deliverables: [
      {
        icon: "layout",
        title: "Responsive Production Website",
        text: "Mobile, tablet, and desktop ready pages built with clean, accessible, modern frontend architecture.",
      },
      {
        icon: "search",
        title: "Technical SEO Foundation",
        text: "Configured page titles, meta descriptions, OpenGraph tags, XML sitemap, robots.txt, and clean heading hierarchy.",
      },
      {
        icon: "lock",
        title: "SSL & Secure Form Handling",
        text: "HTTPS setup, spam-trapped enquiry flows, WhatsApp/email routing, and privacy-ready contact handling.",
      },
      {
        icon: "shoppingBag",
        title: "E-Commerce / Custom Modules",
        text: "Catalog, payment, or custom portal workflows configured and tested end-to-end when part of your scope.",
      },
      {
        icon: "activity",
        title: "Speed & Cross-Browser QA",
        text: "Image optimization, asset compression, and verification across major desktop and mobile browsers.",
      },
      {
        icon: "wrench",
        title: "Post-Launch Support Plan",
        text: "Handover documentation plus optional ongoing maintenance for updates, backups, and enhancements.",
      },
    ],
    faqLead: "Common questions about timelines, redesigns, hosting, and ongoing website maintenance.",
    faqs: [
      {
        q: "How long does it take to build a corporate website or e-commerce store?",
        a: "A focused corporate website typically takes 2 to 4 weeks depending on page count and content readiness. E-commerce stores and custom web applications usually take 4 to 8 weeks based on integrations and workflow complexity.",
      },
      {
        q: "Can you redesign and modernize our existing outdated website?",
        a: "Yes. We can audit your current site, preserve useful content and search rankings with proper redirects, and rebuild it with a faster, mobile-responsive design and stronger security.",
      },
      {
        q: "Do you help with domain registration, hosting, and business email setup?",
        a: "Yes. Because GEMSHINE INFOTECH also handles IT infrastructure and email security, we can assist with domain/DNS configuration, reliable hosting deployment, SSL certificates, and business email setup.",
      },
      {
        q: "Will my website work properly on mobile phones and load fast on slower networks?",
        a: "Every site we build uses mobile-first responsive design, optimized images, and lightweight code so visitors on smartphones get a smooth, fast experience.",
      },
      {
        q: "What happens after the website goes live?",
        a: "We offer Website Maintenance plans covering content updates, security monitoring, backups, and feature additions—or we can train your team to manage routine updates independently.",
      },
    ],
    enquiryTitle: "Plan Your Website With GEMSHINE INFOTECH",
    enquiryLead:
      "Share whether you need a corporate website, an e-commerce platform, a redesign, or a custom web application—we will recommend the right architecture and timeline.",
  },

  "digital-marketing-brand-promotion": {
    slug: "digital-marketing-brand-promotion",
    key: "marketing",
    title: "Digital Marketing & Brand Promotion",
    metaDescription:
      "Digital marketing, social media management, search engine optimization (SEO), brand identity, and online promotion services by GEMSHINE INFOTECH in Sivakasi, Tamil Nadu.",
    eyebrow: "Growth, Visibility & Brand Strategy",
    eyebrowIcon: "megaphone",
    heroSummary:
      "Building a great product or service is only half the journey—customers need to find, recognize, and trust you online. GEMSHINE INFOTECH helps businesses grow their digital footprint through cohesive brand identity, search engine optimization, social media management, and targeted online promotion.",
    primaryCtaLabel: "Grow Your Brand Online",
    whatsappText: "Hello GEMSHINE INFOTECH, I would like to discuss Digital Marketing & Brand Promotion services.",
    showcaseTitle: "Consistent Brand Voice Meets Measurable Reach",
    showcasePillars: [
      { label: "Brand & Search", text: "Memorable visual identity paired with long-term organic SEO visibility." },
      { label: "Social & Campaigns", text: "Consistent social presence and targeted online promotions that drive enquiries." },
    ],
    sections: [
      {
        id: "brand-and-organic",
        eyebrow: "Part 01 · Identity & Organic Discovery",
        title: "Brand Identity, SEO & Social Presence",
        lead: "Strong brands stand out immediately and earn long-term organic traffic. We align your visual identity, search presence, and social channels into one consistent voice.",
        capabilities: [
          {
            title: "Brand Identity",
            icon: "sparkles",
            summary:
              "Creating a cohesive, recognizable identity across your website, social profiles, marketing collateral, and customer touchpoints.",
            includes: [
              "Brand positioning, messaging tone, and visual consistency guidelines",
              "Social media profile branding, banners, and promotional creative templates",
              "Coordinated alignment across digital channels, print/collateral, and web",
              "Trust-building presentation tailored to your target industry and audience",
            ],
            outcome: "A polished, memorable brand image that differentiates you from competitors.",
          },
          {
            title: "Search Engine Optimization (SEO)",
            icon: "search",
            summary:
              "Improving how your business ranks when potential customers actively search for your products or services on Google.",
            includes: [
              "Keyword research focused on buyer intent and regional/industry terms",
              "On-page optimization: headings, meta tags, internal linking & page speed",
              "Local SEO & Google Business Profile optimization for regional discovery",
              "Technical indexing health checks, sitemaps, and search performance reviews",
            ],
            outcome: "Steady, compounding organic search traffic and higher-quality inbound leads.",
          },
          {
            title: "Social Media Management",
            icon: "share2",
            summary:
              "Consistent, purposeful content and profile management across LinkedIn, Instagram, Facebook, and business channels.",
            includes: [
              "Monthly content calendars aligned with product launches and seasons",
              "Designed graphics, product highlights, and informative business posts",
              "Consistent posting schedules, caption writing, and hashtag/topic strategy",
              "Audience engagement support and profile hygiene across platforms",
            ],
            outcome: "An active, trustworthy social presence that keeps your business top-of-mind.",
          },
        ],
      },
      {
        id: "campaigns-and-promotion",
        eyebrow: "Part 02 · Campaigns & Reach",
        title: "Digital Marketing & Online Promotion",
        lead: "When you want to accelerate reach, launch a new offering, or generate targeted leads, structured digital campaigns put your message in front of the right buyers.",
        capabilities: [
          {
            title: "Digital Marketing",
            icon: "target",
            summary:
              "Integrated multi-channel marketing strategies connecting search, social, content, and landing pages to real business goals.",
            includes: [
              "Channel selection matched to B2B or B2C customer buying behavior",
              "Campaign funnel alignment from ad/post click to WhatsApp or enquiry form",
              "Seasonal and product-specific campaign planning for peak demand periods",
              "Iterative messaging refinement based on audience response",
            ],
            outcome: "Coordinated marketing effort focused on enquiries and customer acquisition.",
          },
          {
            title: "Online Promotion",
            icon: "megaphone",
            summary:
              "Targeted promotional campaigns designed to boost awareness, event participation, product visibility, and regional or national reach.",
            includes: [
              "Promotional campaign creatives for offers, launches, and brand awareness",
              "Audience targeting by location, industry interest, and customer profile",
              "Landing-page alignment so promotional traffic converts cleanly",
              "Coordinated cross-platform rollout across social and web channels",
            ],
            outcome: "Faster visibility for new launches, services, and regional expansion.",
          },
          {
            title: "Performance Tracking & Insights",
            icon: "barChart",
            summary:
              "Clear reporting on reach, engagement, search rankings, and enquiry activity so you always know what is working.",
            includes: [
              "Monthly summary of reach, impressions, clicks, and engagement trends",
              "Search visibility and keyword progress tracking",
              "Practical recommendations to double down on top-performing content",
              "Transparent review meetings to adjust priorities for the next cycle",
            ],
            outcome: "Data-informed marketing decisions instead of guesswork.",
          },
        ],
      },
    ],
    processTitle: "How We Build Momentum",
    processLead: "A practical 4-stage marketing cycle focused on clarity, consistency, and measurable growth.",
    steps: [
      {
        n: "01",
        title: "BRAND & MARKET AUDIT",
        icon: "search",
        desc: "We review your current brand presence, website, competitors, target audience, and keyword opportunities.",
      },
      {
        n: "02",
        title: "STRATEGY & CALENDAR",
        icon: "compass",
        desc: "We define positioning, SEO priorities, social themes, and promotional campaign plans tailored to your goals.",
      },
      {
        n: "03",
        title: "CREATE & PROMOTE",
        icon: "megaphone",
        desc: "We produce branded creatives, optimize web pages, publish consistently, and run targeted online promotions.",
      },
      {
        n: "04",
        title: "MEASURE & REFINE",
        icon: "barChart",
        desc: "We track engagement, search progress, and lead quality—refining campaigns each month for stronger ROI.",
      },
    ],
    deliverablesLead: "Structured assets, consistent publishing, and transparent reporting every month.",
    deliverables: [
      {
        icon: "sparkles",
        title: "Brand & Profile Kit",
        text: "Consistent visual templates, bio copy, and channel branding across your website and social profiles.",
      },
      {
        icon: "search",
        title: "SEO Optimization Plan",
        text: "Targeted keyword mapping, on-page improvements, and local business profile enhancements.",
      },
      {
        icon: "share2",
        title: "Monthly Content Calendar",
        text: "Planned posts, graphics, and captions scheduled consistently across your active social channels.",
      },
      {
        icon: "megaphone",
        title: "Promotional Campaign Assets",
        text: "Targeted creatives and messaging built for product launches, seasonal pushes, and brand awareness.",
      },
      {
        icon: "barChart",
        title: "Monthly Progress Report",
        text: "Clear summary of reach, engagement, search visibility, and recommended next steps.",
      },
      {
        icon: "globe",
        title: "Web & Lead Alignment",
        text: "Seamless connection between marketing campaigns and your website enquiry forms or WhatsApp channel.",
      },
    ],
    faqLead: "Answers to common questions about SEO timelines, social media management, and brand promotion.",
    faqs: [
      {
        q: "How soon can we expect results from Digital Marketing and SEO?",
        a: "Social media consistency and online promotions begin improving visibility within the first few weeks. Organic SEO is a compounding channel that typically shows noticeable ranking and traffic gains over 3 to 6 months.",
      },
      {
        q: "Do you handle both graphic creatives and content writing?",
        a: "Yes. We prepare the visual creatives, captions, messaging alignment, and on-page SEO text tailored to your business and industry.",
      },
      {
        q: "Can you manage local promotion for businesses in Sivakasi & Tamil Nadu as well as wider markets?",
        a: "Yes. We support local discovery (such as regional search and Google Business Profile visibility) as well as broader national or B2B brand promotion.",
      },
      {
        q: "Do we need a new website before starting Digital Marketing?",
        a: "Not necessarily, though having a fast, clear website or landing page makes promotions far more effective. If your site needs improvements, we can coordinate directly with our Web Development team.",
      },
    ],
    enquiryTitle: "Elevate Your Brand & Reach",
    enquiryLead:
      "Tell us about your business, target customers, and marketing goals—we will suggest a focused plan across SEO, social media, and online promotion.",
  },

  "mobile-app-development": {
    slug: "mobile-app-development",
    key: "mobile",
    title: "Mobile App Development",
    metaDescription:
      "Android and iOS mobile app development, cross-platform React Native and Flutter apps, mobile UI/UX design, API integration, and Play Store/App Store launch by GEMSHINE INFOTECH in Sivakasi, Tamil Nadu.",
    eyebrow: "Android, iOS & Cross-Platform Engineering",
    eyebrowIcon: "smartphone",
    heroSummary:
      "Reach your customers and streamline field or internal operations directly on their smartphones. GEMSHINE INFOTECH designs and builds fast, intuitive, secure Android and iOS mobile applications tailored to your business goals.",
    primaryCtaLabel: "Start Your Mobile App",
    whatsappText: "Hello GEMSHINE INFOTECH, I would like to discuss Mobile App Development services for my business.",
    showcaseTitle: "Native Performance, Seamless User Experience",
    showcasePillars: [
      { label: "Design & Usability", text: "Intuitive mobile UI/UX, smooth navigation, and responsive layouts across screen sizes." },
      { label: "Engineering & Scale", text: "Reliable Android & iOS builds, secure APIs, push notifications, and store deployment." },
    ],
    sections: [
      {
        id: "mobile-platforms-ux",
        eyebrow: "Part 01 · Platforms & Design",
        title: "Android, iOS & Cross-Platform App Development",
        lead: "Whether you need a customer-facing app on Google Play and the Apple App Store or an internal business operations app, we build dependable mobile software from concept to release.",
        capabilities: [
          {
            title: "Android & iOS App Development",
            icon: "smartphone",
            summary:
              "Purpose-built mobile apps engineered for smooth everyday performance across modern Android smartphones and Apple iOS devices.",
            includes: [
              "Customer-facing ordering, booking, loyalty, and service companion apps",
              "Internal staff, sales, delivery, and inventory tracking mobile apps",
              "Offline-friendly data caching and responsive gesture interactions",
              "Device hardware integration (camera, QR/barcode scanner, GPS, biometrics)",
            ],
            outcome: "A reliable mobile product your customers and team enjoy using daily.",
          },
          {
            title: "Cross-Platform Apps (React Native / Flutter)",
            icon: "layers",
            summary:
              "Shared-codebase cross-platform architecture that delivers native-feel Android and iOS apps faster and with lower maintenance overhead.",
            includes: [
              "Single unified codebase targeting both Google Play and Apple App Store",
              "Consistent UI components and smooth 60fps animations across platforms",
              "Faster feature rollouts and synchronized updates for Android & iOS users",
              "Clean, modular architecture ready for long-term feature expansion",
            ],
            outcome: "Faster time to market across both mobile platforms without maintaining two separate codebases.",
          },
          {
            title: "Mobile UI/UX Design",
            icon: "layout",
            summary:
              "Thumb-friendly interfaces, clear visual hierarchy, and friction-free user flows designed specifically for mobile screens.",
            includes: [
              "Interactive wireframes, user journey mapping, and clickable prototypes",
              "Accessible typography, dark/light contrast, and brand-aligned visual design",
              "Streamlined onboarding, sign-in, and multi-step checkout/booking screens",
              "Adaptive layout testing across compact phones, large phones, and tablets",
            ],
            outcome: "Higher user adoption and lower drop-off thanks to effortless mobile usability.",
          },
        ],
      },
      {
        id: "mobile-backend-launch",
        eyebrow: "Part 02 · Integrations & Launch",
        title: "API Integration, Security & App Store Lifecycle",
        lead: "A great mobile app depends on a secure backend, dependable third-party integrations, and smooth store approvals and updates.",
        capabilities: [
          {
            title: "API & Backend Integration",
            icon: "server",
            summary:
              "Secure data synchronization connecting your mobile app with web portals, cloud databases, payment gateways, and existing business systems.",
            includes: [
              "REST/JSON API integration with your website, CRM, ERP, or admin dashboard",
              "Secure user authentication (OTP, email/password, token-based sessions)",
              "Payment gateway, SMS/WhatsApp alerts, and Firebase push notifications",
              "Real-time order/status updates and role-based admin management panels",
            ],
            outcome: "Your mobile app, website, and internal operations stay seamlessly synced in real time.",
          },
          {
            title: "App Security & Performance Tuning",
            icon: "shieldCheck",
            summary:
              "Security-conscious mobile engineering backed by GEMSHINE INFOTECH's cybersecurity expertise—protecting user data and app integrity.",
            includes: [
              "Encrypted HTTPS communication and secure local token storage",
              "Input validation, permission minimization, and API rate/access protection",
              "Startup time optimization, image compression, and memory profiling",
              "Crash monitoring and diagnostic logging for quick issue resolution",
            ],
            outcome: "Fast, stable app releases that protect user privacy and business data.",
          },
          {
            title: "App Store Launch & Maintenance",
            icon: "rocket",
            summary:
              "End-to-end publishing assistance for Google Play Store and Apple App Store, followed by ongoing OS updates and feature support.",
            includes: [
              "Store listing preparation (screenshots, app descriptions, privacy declarations)",
              "Signed release builds, internal testing tracks, and review submission support",
              "Ongoing compatibility updates for new Android and iOS OS versions",
              "Bug fixes, dependency upgrades, and incremental feature enhancements",
            ],
            outcome: "A stress-free launch and dependable long-term upkeep after release day.",
          },
        ],
      },
    ],
    processTitle: "Our Mobile App Development Process",
    processLead: "A structured, collaborative workflow from idea validation to store launch and ongoing support.",
    steps: [
      {
        n: "01",
        title: "DISCOVERY & APP SCOPE",
        icon: "search",
        desc: "We define user roles, core features, target platforms (Android, iOS, or both), and backend/API requirements.",
      },
      {
        n: "02",
        title: "UI/UX PROTOTYPING",
        icon: "layout",
        desc: "We design mobile screens, navigation flows, and interactive prototypes so you can review the experience early.",
      },
      {
        n: "03",
        title: "BUILD, API & QA TESTING",
        icon: "code2",
        desc: "We develop the mobile app, connect APIs and notifications, and test thoroughly across real Android and iOS devices.",
      },
      {
        n: "04",
        title: "STORE LAUNCH & SUPPORT",
        icon: "rocket",
        desc: "We publish to Google Play and App Store, monitor stability, and support ongoing updates and new features.",
      },
    ],
    deliverablesLead: "Everything required to test, publish, and operate your mobile application reliably.",
    deliverables: [
      {
        icon: "smartphone",
        title: "Android & iOS App Builds",
        text: "Production-ready signed APK/AAB and iOS builds tested across multiple screen sizes and OS versions.",
      },
      {
        icon: "layout",
        title: "Mobile UI/UX Screens",
        text: "Cohesive, brand-aligned mobile interface screens, app icon assets, and splash screen configuration.",
      },
      {
        icon: "server",
        title: "Connected Backend / Admin Sync",
        text: "Configured APIs, authentication, push notifications, and admin management integration.",
      },
      {
        icon: "lock",
        title: "App Security & Privacy Setup",
        text: "HTTPS transport security, encrypted storage, permission hygiene, and store data-safety compliance.",
      },
      {
        icon: "rocket",
        title: "Play Store & App Store Publishing",
        text: "Complete store submission support including store graphics, compliance checks, and rollout.",
      },
      {
        icon: "wrench",
        title: "Post-Launch Maintenance",
        text: "Ongoing OS compatibility updates, crash monitoring, bug fixes, and feature iteration support.",
      },
    ],
    faqLead: "Common questions about Android vs. iOS, timelines, costs, and app store publishing.",
    faqs: [
      {
        q: "Should we build separate native apps or a cross-platform app for Android and iOS?",
        a: "For most businesses, cross-platform frameworks like React Native or Flutter provide native-level performance across both Android and iOS from a single codebase—reducing build time and ongoing maintenance cost.",
      },
      {
        q: "How long does it take to develop and launch a mobile app?",
        a: "A focused MVP or business utility app typically takes 4 to 8 weeks. Feature-rich customer apps with custom backends, payments, and store approvals usually take 8 to 14 weeks.",
      },
      {
        q: "Can the mobile app connect to our existing website or billing/ERP system?",
        a: "Yes. We build and integrate REST APIs so your mobile app shares users, products, orders, or internal records seamlessly with your website or existing software.",
      },
      {
        q: "Do you handle Google Play Store and Apple App Store publishing?",
        a: "Yes. We assist with developer account setup guidance, store screenshots, privacy policy requirements, release builds, and review submissions until your app is live.",
      },
      {
        q: "Do you provide updates after Android or iOS releases new OS versions?",
        a: "Yes. Our maintenance plans keep your app updated for new Android/iOS SDK requirements, security patches, bug fixes, and new feature additions.",
      },
    ],
    enquiryTitle: "Plan Your Mobile App With GEMSHINE INFOTECH",
    enquiryLead:
      "Tell us about your app idea, target users (customers or internal staff), and whether you need Android, iOS, or both—we will map out the best approach.",
  },

  /* Commented out while ISO & Policy cards are hidden:
  "iso-certification-assistance": {
    slug: "iso-certification-assistance",
    key: "iso",
    title: "ISO Certification Assistance",
    metaDescription:
      "ISO certification application support, documentation assistance, compliance preparation, and management system documentation by GEMSHINE INFOTECH in Sivakasi, Tamil Nadu.",
    eyebrow: "Compliance, Quality & Certification Readiness",
    eyebrowIcon: "award",
    heroSummary:
      "Preparing for ISO certification can feel overwhelming when documentation, operational records, and audit requirements are scattered. GEMSHINE INFOTECH guides organizations step-by-step through application preparation, management system documentation, and compliance readiness so you approach certification audits with confidence.",
    primaryCtaLabel: "Start ISO Preparation",
    whatsappText: "Hello GEMSHINE INFOTECH, I would like to enquire about ISO Certification Assistance.",
    showcaseTitle: "Structured Readiness From Application to Audit",
    showcasePillars: [
      { label: "Documentation & Systems", text: "Clear quality, security, and management system records built around your workflow." },
      { label: "Compliance & Application", text: "End-to-end application coordination and pre-audit readiness checks." },
    ],
    sections: [
      {
        id: "iso-application-systems",
        eyebrow: "Part 01 · Application & System Structure",
        title: "Certification Application & Management Systems",
        lead: "A successful ISO journey starts with choosing the right scope and structuring a management system that matches how your company actually works—not generic paperwork nobody follows.",
        capabilities: [
          {
            title: "ISO Certification Application Support",
            icon: "award",
            summary:
              "Guided assistance with scoping, application forms, and preparing the required organizational information for accreditation bodies.",
            includes: [
              "Clarifying certification scope, business units, and applicable standard requirements",
              "Preparing accurate application submissions and supporting organizational details",
              "Coordinating timelines and readiness milestones prior to formal assessment",
              "Guidance for first-time applicants as well as organizations expanding scope",
            ],
            outcome: "A smooth, error-free certification application process without unnecessary delays.",
          },
          {
            title: "Management System Documentation",
            icon: "layers",
            summary:
              "Building structured Quality Management System (QMS) or Information Security Management System (ISMS) documentation tailored to your team.",
            includes: [
              "Defining quality/security objectives, organizational roles, and process maps",
              "Creating structured manuals, control registers, and record-keeping templates",
              "Aligning IT, HR, operations, and security practices with ISO clause requirements",
              "Ensuring documents are practical, easy to maintain, and audit-traceable",
            ],
            outcome: "A cohesive management system your staff can use daily and auditors can verify easily.",
          },
        ],
      },
      {
        id: "iso-documentation-compliance",
        eyebrow: "Part 02 · Documentation & Audit Readiness",
        title: "Documentation Assistance & Compliance Preparation",
        lead: "We bridge the gap between current operations and ISO audit expectations by organizing evidence, resolving gaps early, and preparing your team for assessment.",
        capabilities: [
          {
            title: "Documentation Assistance",
            icon: "fileText",
            summary:
              "Hands-on drafting, formatting, and organizing of policies, procedures, forms, and evidence logs required for compliance.",
            includes: [
              "Reviewing existing records to identify missing or outdated documentation",
              "Drafting standardized procedures, checklists, and operational logs",
              "Establishing version control, approval records, and document indexing",
              "Connecting seamlessly with GEMSHINE INFOTECH's Policy & Documentation Support",
            ],
            outcome: "Complete, well-organized documentation ready for internal review and external audits.",
          },
          {
            title: "Compliance Preparation",
            icon: "clipboardCheck",
            summary:
              "Gap assessments, pre-audit walkthroughs, and corrective-action planning so your team is confident before the certification audit.",
            includes: [
              "Clause-by-clause readiness review against your target ISO standard",
              "Identifying operational or IT security gaps before the external auditor arrives",
              "Guidance on management reviews, internal audit records, and corrective actions",
              "Staff briefing on what auditors inspect and how to present evidence clearly",
            ],
            outcome: "Fewer non-conformities and stronger confidence during certification assessments.",
          },
        ],
      },
    ],
    processTitle: "Our ISO Assistance Roadmap",
    processLead: "A clear 4-step path from gap discovery to certification readiness.",
    steps: [
      {
        n: "01",
        title: "SCOPE & GAP ASSESSMENT",
        icon: "search",
        desc: "We review your business operations, target ISO standard (e.g., ISO 9001, ISO 27001), and current documentation against requirements.",
      },
      {
        n: "02",
        title: "SYSTEM & DOCUMENT BUILD",
        icon: "fileText",
        desc: "We prepare management system manuals, procedures, registers, and policy documents customized to your processes.",
      },
      {
        n: "03",
        title: "IMPLEMENTATION & PRE-AUDIT",
        icon: "clipboardCheck",
        desc: "We help your team adopt records, close compliance gaps, and verify readiness through structured pre-audit checks.",
      },
      {
        n: "04",
        title: "APPLICATION & AUDIT SUPPORT",
        icon: "award",
        desc: "We assist with certification application submission and support you through audit preparation and ongoing compliance upkeep.",
      },
    ],
    deliverablesLead: "Clear, audit-ready documentation and practical compliance guidance tailored to your business.",
    deliverables: [
      {
        icon: "clipboardCheck",
        title: "Readiness Gap Report",
        text: "A clear breakdown of what is already compliant and which records or controls need to be put in place.",
      },
      {
        icon: "layers",
        title: "Management System Pack",
        text: "Structured manuals, scope statements, objectives, and process interaction documentation.",
      },
      {
        icon: "fileText",
        title: "Standardized Forms & Registers",
        text: "Ready-to-use templates for risk logs, training records, corrective actions, and internal reviews.",
      },
      {
        icon: "award",
        title: "Application Preparation Pack",
        text: "Organized organizational details and supporting documents needed to submit your ISO certification application.",
      },
      {
        icon: "shieldCheck",
        title: "IT & Security Alignment",
        text: "For security-focused standards like ISO 27001, seamless coordination with our Cyber Security Audit team.",
      },
      {
        icon: "users",
        title: "Team Readiness Briefing",
        text: "Clear orientation so key staff understand their roles, records, and audit expectations.",
      },
    ],
    faqLead: "Common questions about ISO standards, preparation timelines, and documentation requirements.",
    faqs: [
      {
        q: "Which ISO standards can GEMSHINE INFOTECH assist us in preparing for?",
        a: "We assist businesses with documentation, compliance preparation, and application support for common management system standards such as ISO 9001 (Quality Management) and ISO 27001 (Information Security), as well as related operational compliance frameworks.",
      },
      {
        q: "Does GEMSHINE INFOTECH issue the ISO certificate directly?",
        a: "Official ISO certificates are issued by independent accredited certification bodies after their audit. GEMSHINE INFOTECH acts as your preparation, documentation, and compliance assistance partner so you are fully ready for the certification body's assessment.",
      },
      {
        q: "How long does ISO preparation usually take?",
        a: "Timelines depend on organization size, existing processes, and standard complexity—typically ranging from 4 to 12 weeks for documentation and readiness preparation.",
      },
      {
        q: "Can you combine ISO 27001 preparation with a Cyber Security Audit?",
        a: "Yes. Because GEMSHINE INFOTECH also provides Cyber Security Auditing and IT Policy Creation, we can align technical security controls and required documentation under one roof.",
      },
    ],
    enquiryTitle: "Prepare for ISO Certification With Clarity",
    enquiryLead:
      "Share which ISO standard you are targeting and your company size—we will outline the documentation, timeline, and readiness steps required.",
  },

  "policy-documentation-support": {
    slug: "policy-documentation-support",
    key: "policy",
    title: "Policy & Documentation Support",
    metaDescription:
      "IT policy creation, information security policies, company documentation, Standard Operating Procedures (SOP), and business process documentation by GEMSHINE INFOTECH.",
    eyebrow: "Governance, SOPs & Operational Clarity",
    eyebrowIcon: "fileText",
    heroSummary:
      "Growing businesses run into bottlenecks when critical knowledge lives only in people's heads or informal messages. GEMSHINE INFOTECH creates clear, tailored IT policies, information security policies, Standard Operating Procedures (SOPs), and business process documentation that keep your organization consistent and audit-ready.",
    primaryCtaLabel: "Request Documentation Support",
    whatsappText: "Hello GEMSHINE INFOTECH, I would like to enquire about Policy & Documentation Support services.",
    showcaseTitle: "Clear Rules, Repeatable Processes, Reliable Records",
    showcasePillars: [
      { label: "IT & Security Policies", text: "Practical usage, access, backup, password, and information security rules." },
      { label: "SOPs & Process Docs", text: "Step-by-step operating procedures and structured company documentation." },
    ],
    sections: [
      {
        id: "it-and-security-policies",
        eyebrow: "Part 01 · Governance & Risk Control",
        title: "IT & Information Security Policies",
        lead: "Clear policies set expectations for how staff use company systems, handle sensitive data, and respond to security incidents—essential for both daily discipline and compliance audits.",
        capabilities: [
          {
            title: "IT Policy Creation",
            icon: "shieldCheck",
            summary:
              "Practical, readable policies governing company devices, internet/email usage, software installation, and IT asset handling.",
            includes: [
              "Acceptable Use Policy (AUP) for laptops, phones, email, and internet",
              "Device onboarding, offboarding, and asset return guidelines",
              "Software licensing, unauthorized app restrictions, and BYOD rules",
              "IT support escalation, maintenance, and change-management guidelines",
            ],
            outcome: "Clear rules every employee understands, reducing misuse and IT friction.",
          },
          {
            title: "Information Security Policies",
            icon: "lock",
            summary:
              "Structured security governance covering access control, passwords, backups, data classification, and incident response.",
            includes: [
              "Password, MFA, and least-privilege access control policies",
              "Data protection, confidential information handling, and backup policies",
              "Phishing reporting and security incident response procedures",
              "Vendor/third-party access rules aligned with ISO and client requirements",
            ],
            outcome: "Stronger security accountability and smoother enterprise/client vendor reviews.",
          },
        ],
      },
      {
        id: "operational-documentation",
        eyebrow: "Part 02 · Operations & Consistency",
        title: "SOPs, Business Processes & Company Documentation",
        lead: "Well-written SOPs and company documentation make onboarding faster, eliminate guesswork, and ensure consistent quality even as teams scale.",
        capabilities: [
          {
            title: "Standard Operating Procedures (SOP)",
            icon: "clipboardCheck",
            summary:
              "Step-by-step operational guides documenting exact responsibilities, tools, checks, and escalation paths for recurring tasks.",
            includes: [
              "Department-wise SOPs for IT, admin, operations, customer support, and sales",
              "Clear step-by-step instructions with owner roles and completion checklists",
              "Exception handling and approval workflow definitions",
              "Consistent document numbering, revision history, and ownership metadata",
            ],
            outcome: "Repeatable execution and faster training for new team members.",
          },
          {
            title: "Business Process Documentation",
            icon: "briefcase",
            summary:
              "Mapping end-to-end cross-team workflows so handoffs, approvals, and bottlenecks are visible and easy to optimize.",
            includes: [
              "End-to-end workflow mapping from customer enquiry to delivery & billing",
              "Clear RACI / responsibility boundaries across departments",
              "Identifying redundant manual steps and documentation gaps",
              "Structured process maps ready for ISO or management reviews",
            ],
            outcome: "Fewer handoff errors and smoother coordination across departments.",
          },
          {
            title: "Company Documentation",
            icon: "bookOpen",
            summary:
              "Polished internal handbooks, operational manuals, templates, and reference documents organized in a clean, maintainable format.",
            includes: [
              "Employee IT & operational onboarding handbooks",
              "Standardized internal forms, checklists, and register templates",
              "Centralized document index and folder/versioning structure",
              "Review and update schedule so documents stay current over time",
            ],
            outcome: "An organized knowledge base that protects institutional knowledge.",
          },
        ],
      },
    ],
    processTitle: "How We Build Your Documentation",
    processLead: "No copy-paste bloat—we interview your team, map real workflows, and deliver clear, usable documents.",
    steps: [
      {
        n: "01",
        title: "DISCOVERY & INVENTORY",
        icon: "search",
        desc: "We understand your business structure, review existing notes or policies, and identify priority documentation needs.",
      },
      {
        n: "02",
        title: "WORKFLOW WALKTHROUGH",
        icon: "users",
        desc: "We speak with key team members to capture how work actually happens—tools used, approvals, and edge cases.",
      },
      {
        n: "03",
        title: "DRAFTING & FORMATTING",
        icon: "penTool",
        desc: "We author crisp, plain-English policies, SOPs, and process documents with consistent structure and version control.",
      },
      {
        n: "04",
        title: "REVIEW & HANDOVER",
        icon: "fileCheck2",
        desc: "We refine drafts with your leadership, finalize editable master copies, and help organize your internal document library.",
      },
    ],
    deliverablesLead: "Editable, well-structured documents ready for immediate internal adoption and audits.",
    deliverables: [
      {
        icon: "shieldCheck",
        title: "Tailored IT & Security Policy Pack",
        text: "Customized Acceptable Use, Access Control, Backup, Password, and Incident Response policies.",
      },
      {
        icon: "clipboardCheck",
        title: "Departmental SOP Library",
        text: "Step-by-step Standard Operating Procedures formatted cleanly with roles, triggers, and checklists.",
      },
      {
        icon: "briefcase",
        title: "Process Flow Documentation",
        text: "Clear workflow breakdowns showing how tasks, approvals, and records move across teams.",
      },
      {
        icon: "bookOpen",
        title: "Company Handbooks & Templates",
        text: "Onboarding guides, operational forms, and standardized registers your staff can reuse daily.",
      },
      {
        icon: "fileText",
        title: "Editable Master Formats",
        text: "Delivered in clean, editable formats (Word/PDF/Markdown) with document IDs and revision tables.",
      },
      {
        icon: "award",
        title: "Audit & ISO Compatibility",
        text: "Structured so documents support client vendor questionnaires, ISO readiness, and internal governance.",
      },
    ],
    faqLead: "Common questions about custom policies, SOP creation, and updating existing company documents.",
    faqs: [
      {
        q: "Are these generic templates or customized to our company?",
        a: "Every policy and SOP is tailored to your team size, software tools, workflows, and risk profile. Generic templates often conflict with how a business actually operates—we write documents your team can genuinely follow.",
      },
      {
        q: "We already have rough notes or old documents—can you organize and rewrite them?",
        a: "Yes. Many businesses have scattered Word docs, PDFs, or chat instructions. We consolidate, update, standardize, and turn them into a clean, version-controlled documentation set.",
      },
      {
        q: "Can we request just IT & Information Security Policies, or just SOPs?",
        a: "Yes. You can engage us specifically for IT/Security policies (for example, to satisfy a client security questionnaire or audit) or for full operational SOP and company documentation.",
      },
      {
        q: "What file formats do we receive?",
        a: "You receive clean, editable master documents (such as DOCX/Google Docs compatible files) alongside ready-to-share PDF versions and a structured document index.",
      },
    ],
    enquiryTitle: "Organize Your Policies & SOPs",
    enquiryLead:
      "Let us know which policies, SOPs, or company documents you need—whether starting from scratch or upgrading existing records.",
  },
  */
};

export const serviceSlugs = Object.keys(serviceDetails);
