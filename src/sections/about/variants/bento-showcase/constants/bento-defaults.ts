// Single responsibility: Curated architectural defaults and verified local assets for about:bento-showcase.

export interface BentoExpertiseCardData {
  readonly title: string;
  readonly description: string;
  readonly backgroundImage?: string;
}

export interface BentoStrengthCardData {
  readonly stat: string;
  readonly subtitle: string;
  readonly description: string;
  readonly iconSrc?: string;
}

export const BENTO_DEFAULTS = {
  eyebrow: "About Us",
  heading: "Crafting Timeless Sanctuaries Since 1998",
  supportingText:
    "We unite passive architectural engineering, tactile natural materials, and decades of estate stewardship to build serene sanctuaries designed to endure across generations.",
  ctaText: "Discover Our Story",
  ctaLink: "#contact",
  bannerImage: "/assets/images/cliffside-glass-pavilion.webp",
  portraitImage: "/assets/images/foothills-residential-villa.webp",
  expertiseCard: {
    title: "25+ Years",
    description: "Proven architectural craftsmanship across signature hillside and coastal estates.",
    backgroundImage: "/assets/images/stone-poolside-sanctuary.webp",
  } as BentoExpertiseCardData,
  strengthCard: {
    stat: "42+",
    subtitle: "Signature Enclaves",
    description: "Low-density private sanctuaries engineered with enduring structural precision.",
  } as BentoStrengthCardData,
} as const;
