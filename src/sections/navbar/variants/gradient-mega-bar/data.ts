export interface MegaSolutionItem {
  id: string;
  title: string;
  description: string;
  href: string;
  iconUrl: string;
}

export interface GradientNavLink {
  id: string;
  label: string;
  href: string;
}

export const GRADIENT_NAV_DATA = {
  alertLabel: "Advisory: 2026 Enterprise Architecture Brief Available",
  alertHref: "#insights",
  actionLabel: "Book a Briefing",
  logoSrc: "/assets/placeholders/hero-product.svg",
  logoAlt: "Brand Mark",
  brandName: "Nakshatra",
  dropdownLabel: "Solutions",
  panelTitle: "CORE CAPABILITIES",
  panelDescription: "End-to-end engineering, cloud modernization, and resilient platforms built for enterprise scale.",
  exploreAllLabel: "Explore All Solutions",
  exploreAllHref: "#services",
  ctaLabel: "Talk to Us",
  ctaHref: "#cta",
  navLinks: [
    { id: "insights", label: "Insights", href: "#insights" },
    { id: "methodology", label: "Methodology", href: "#methodology" },
    { id: "recognition", label: "Recognition", href: "#recognition" },
    { id: "testimonials", label: "Clients", href: "#testimonials" },
  ] as GradientNavLink[],
  solutions: [
    { id: "cloud", title: "Cloud Architecture", description: "Multi-region resilient infrastructure and zero-downtime migration.", href: "#services", iconUrl: "/assets/tarpaulin/industrial-icon.svg" },
    { id: "security", title: "Zero-Trust Security", description: "Continuous posture monitoring and identity-first compliance.", href: "#services", iconUrl: "/assets/tarpaulin/irrigation-icon.svg" },
    { id: "ai", title: "Applied AI Systems", description: "Production RAG pipelines, governance, and workflow automation.", href: "#services", iconUrl: "/assets/tarpaulin/water-drop-icon.svg" },
    { id: "data", title: "Data Engineering", description: "Real-time lakehouse telemetry and unified analytics fabrics.", href: "#services", iconUrl: "/assets/tarpaulin/hero-button-icon.svg" },
    { id: "platform", title: "Platform Delivery", description: "Internal developer portals and high-velocity CI/CD pipelines.", href: "#services", iconUrl: "/assets/placeholders/site-map.svg" },
    { id: "advisory", title: "Executive Advisory", description: "Architecture audits, FinOps optimization, and board readiness.", href: "#services", iconUrl: "/assets/placeholders/about-team.svg" },
  ] as MegaSolutionItem[],
};
