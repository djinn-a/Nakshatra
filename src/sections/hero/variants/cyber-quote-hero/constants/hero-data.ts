// Single responsibility: Default content & config resolver for Cyber Quote Hero.
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../../schema";

export interface CyberBreadcrumbItem {
  label: string;
  href?: string;
}

export interface CyberQuoteHeroData {
  breadcrumbs: CyberBreadcrumbItem[];
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  imageSrc: string;
  imageAlt: string;
  quote: string;
  quoteAuthor: string;
}

const DEFAULTS: CyberQuoteHeroData = {
  breadcrumbs: [
    { label: "Home", href: "#top" },
    { label: "Solutions", href: "#solutions" },
    { label: "Cybersecurity" },
  ],
  eyebrow: "CYBERSECURITY",
  title: "Cybersecurity that enables confident change.",
  description:
    "Security should help your organisation move with confidence. We help you understand your exposure, protect critical assets and build the resilience to adapt in a changing threat landscape.",
  ctaLabel: "Discuss your security priorities",
  ctaHref: "#contact",
  imageSrc: "/assets/images/cliffside-glass-pavilion.webp",
  imageAlt: "Cybersecurity enterprise operations center",
  quote: "“Security should enable progress, not stand in its way.”",
  quoteAuthor: "OUR APPROACH",
};

export function resolveCyberHeroData(config?: Partial<HeroConfig>): CyberQuoteHeroData {
  const cfg = { ...HERO_DEFAULT_CONFIG, ...config };
  const isDefault = cfg.heroTitle === HERO_DEFAULT_CONFIG.heroTitle;
  return {
    ...DEFAULTS,
    eyebrow: isDefault ? DEFAULTS.eyebrow : cfg.heroTitle,
    title: isDefault ? DEFAULTS.title : cfg.visionHeading,
    description: isDefault ? DEFAULTS.description : cfg.visionBody || DEFAULTS.description,
    imageSrc: cfg.imageUrl === HERO_DEFAULT_CONFIG.imageUrl ? DEFAULTS.imageSrc : cfg.imageUrl,
  };
}
