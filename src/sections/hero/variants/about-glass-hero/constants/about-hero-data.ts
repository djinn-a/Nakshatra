// Single responsibility: Backward-safe studio defaults for About Glass Hero.
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../../schema";

export interface AboutGlassHeroData {
  eyebrow: string;
  title: string;
  body: string;
  ctaLabel: string;
  imageSrc: string;
  imageAlt: string;
}

const DEFAULT_DATA: AboutGlassHeroData = {
  eyebrow: "About Our Studio",
  title: "Architectural craft made more enduring.",
  body: "We help visionary partners shape serene environments thoughtfully, sustainably, and with an unwavering focus on what makes places last.",
  ctaLabel: "Talk to Us",
  imageSrc: "/assets/images/cliffside-glass-pavilion.webp",
  imageAlt: "Cliffside glass pavilion nestled in coastal hills",
};

export function resolveAboutHeroData(config: HeroConfig): AboutGlassHeroData {
  const merged = { ...HERO_DEFAULT_CONFIG, ...config };
  const isDefaultHero = merged.heroTitle === HERO_DEFAULT_CONFIG.heroTitle;

  return {
    eyebrow: isDefaultHero ? DEFAULT_DATA.eyebrow : merged.heroTitle,
    title: isDefaultHero ? DEFAULT_DATA.title : merged.visionHeading,
    body: isDefaultHero ? DEFAULT_DATA.body : merged.visionBody,
    ctaLabel: DEFAULT_DATA.ctaLabel,
    imageSrc: isDefaultHero ? DEFAULT_DATA.imageSrc : merged.imageUrl,
    imageAlt: DEFAULT_DATA.imageAlt,
  };
}
