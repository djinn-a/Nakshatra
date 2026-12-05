export interface HeroOverlayCta {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export const GLASS_HERO_DATA = {
  eyebrow: "ENTERPRISE ARCHITECTURE STUDIO",
  titleDesktop: "Systems built for scale. Designed for clarity.",
  imageSrc: "/assets/images/cliffside-glass-pavilion.webp",
  imageAlt: "Architectural glass pavilion overlooking coastal horizon",
  cardEyebrow: "FEATURED CAPABILITY",
  cardTitle: "Resilient platforms without the friction",
  cardBody: "We partner with engineering leaders to modernize core infrastructure, unify telemetry, and ship mission-critical products faster.",
  primaryCta: { label: "Explore Capabilities", href: "#services", variant: "primary" } as HeroOverlayCta,
  secondaryCta: { label: "Read Our Brief", href: "#insights", variant: "secondary" } as HeroOverlayCta,
};
