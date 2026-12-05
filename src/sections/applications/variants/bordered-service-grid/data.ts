export interface HelpServiceItem {
  num: string;
  title: string;
  desc: string;
  iconPath: string;
}

export const BORDERED_SERVICE_DATA = {
  title: "How we help teams ship faster",
  description: "From zero-downtime cloud migrations to governed AI workflows, every engagement is engineered for measurable resilience and velocity.",
  ctaLabel: "Explore All Services",
  ctaHref: "#cta",
  services: [
    { num: "01", title: "Cloud Foundations", desc: "Multi-region landing zones, IaC automation, and cost-aware compute.", iconPath: "/assets/tarpaulin/industrial-icon.svg" },
    { num: "02", title: "Zero-Trust Security", desc: "Identity federation, posture hardening, and automated compliance.", iconPath: "/assets/tarpaulin/irrigation-icon.svg" },
    { num: "03", title: "Data & Lakehouse", desc: "Streaming pipelines, warehouse governance, and sub-second analytics.", iconPath: "/assets/tarpaulin/water-drop-icon.svg" },
    { num: "04", title: "Applied AI Engineering", desc: "Production retrieval systems, eval harnesses, and safe agent ops.", iconPath: "/assets/tarpaulin/hero-button-icon.svg" },
    { num: "05", title: "Platform Engineering", desc: "Golden paths, developer portals, and deterministic CI/CD release trains.", iconPath: "/assets/placeholders/site-map.svg" },
    { num: "06", title: "Observability & SRE", desc: "OpenTelemetry tracing, SLO burn alerts, and automated incident response.", iconPath: "/assets/placeholders/about-team.svg" },
    { num: "07", title: "App Modernization", desc: "Incremental strangler-fig migrations from monoliths to modular APIs.", iconPath: "/assets/placeholders/hero-product.svg" },
    { num: "08", title: "Executive Advisory", desc: "Architecture due diligence, FinOps playbooks, and board-level roadmaps.", iconPath: "/assets/contact-us/cta-arrow-icon.svg" },
  ] as HelpServiceItem[],
};
