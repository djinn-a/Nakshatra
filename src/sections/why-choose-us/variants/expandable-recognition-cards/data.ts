export interface RecognitionItem {
  id: string;
  category: string;
  title: string;
  desc: string;
  image: string;
}

export const RECOGNITION_DATA = {
  eyebrow: "RECOGNITION & CREDENTIALS",
  title: "Trusted by analysts and\nenterprise engineering leaders",
  description: "Independent validations across cloud architecture, zero-trust security, and production AI delivery.",
  items: [
    {
      id: "rec-1",
      category: "Cloud Excellence",
      title: "Premier Enterprise Infrastructure Partner of the Year for Multi-Region Resilience",
      desc: "Recognized for zero-downtime migrations across regulated financial and healthcare platforms.",
      image: "/assets/images/green-institutional-campus.webp",
    },
    {
      id: "rec-2",
      category: "Security & Trust",
      title: "ISO 27001 & SOC 2 Type II Certified Delivery Practice with Automated Governance",
      desc: "Continuous compliance verification built into every reference architecture we ship.",
      image: "/assets/images/cedar-ridge-overlook.webp",
    },
    {
      id: "rec-3",
      category: "Innovation Award",
      title: "Top Applied AI Systems Integrator for Deterministic Enterprise Workflows",
      desc: "Honored for measurable latency reduction and auditable evaluation pipelines at scale.",
      image: "/assets/images/stone-poolside-sanctuary.webp",
    },
  ] as RecognitionItem[],
};
