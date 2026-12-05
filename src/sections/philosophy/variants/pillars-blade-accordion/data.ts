export interface PillarBladeItem {
  id: string;
  title: string;
  subtitle: string;
  linkText: string;
  href: string;
  bgImage: string;
}

export const PILLAR_BLADES: PillarBladeItem[] = [
  { id: "purpose", title: "PURPOSE", subtitle: "Every brand we build solves a real problem for real people. Impact is the metric that matters most.", linkText: "View Our Impact", href: "#impact", bgImage: "/assets/images/alpine-ridge-sunrise.webp" },
  { id: "people", title: "PEOPLE FIRST", subtitle: "Our clients, our team, and our communities come before everything. Relationships are our foundation.", linkText: "View Community Initiatives", href: "#community", bgImage: "/assets/images/woodland-canopy-path.webp" },
  { id: "built-to-last", title: "BUILT TO LAST", subtitle: "We build for the long term — in business, in relationships, and in the impact we leave behind.", linkText: "View Long-term Vision", href: "#vision", bgImage: "/assets/images/stone-poolside-sanctuary.webp" },
];
