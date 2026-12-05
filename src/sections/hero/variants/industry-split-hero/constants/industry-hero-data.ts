// Single responsibility: Default brand-neutral data for Industry Split Hero.
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../../schema";

export interface IndustryHeroData {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  mainImage: { src: string; alt: string };
}

const DEFAULT_HERO_DATA: IndustryHeroData = {
  eyebrow: "INDUSTRIES",
  title: "Technology progress in your industry context",
  description:
    "Every industry faces a different combination of customer expectations, operating pressures, regulation and technology change. We bring relevant capabilities together around the challenges that matter in your world.",
  ctaLabel: "Discuss your industry priorities",
  ctaHref: "#contact",
  mainImage: {
    src: "/assets/images/cliffside-glass-pavilion.webp",
    alt: "Modern glass architecture representing connected industry progress",
  },
};

export function resolveIndustryHeroData(config: HeroConfig): IndustryHeroData {
  const cfg = { ...HERO_DEFAULT_CONFIG, ...config };
  const isDefaultHero = cfg.heroTitle === HERO_DEFAULT_CONFIG.heroTitle;
  return {
    eyebrow: isDefaultHero ? DEFAULT_HERO_DATA.eyebrow : cfg.heroTitle,
    title: isDefaultHero ? DEFAULT_HERO_DATA.title : cfg.visionHeading,
    description: isDefaultHero ? DEFAULT_HERO_DATA.description : cfg.visionBody,
    ctaLabel: DEFAULT_HERO_DATA.ctaLabel,
    ctaHref: DEFAULT_HERO_DATA.ctaHref,
    mainImage: {
      src: isDefaultHero ? DEFAULT_HERO_DATA.mainImage.src : cfg.imageUrl,
      alt: DEFAULT_HERO_DATA.mainImage.alt,
    },
  };
}
