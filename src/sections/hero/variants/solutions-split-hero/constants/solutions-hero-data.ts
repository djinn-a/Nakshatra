// Single responsibility: Default content and safe config merger for Solutions Split Hero.
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../../schema";

export type SolutionsHeroData = {
  eyebrow: string;
  titleDesktop: string;
  titleMobile: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  imageSrc: string;
  imageAlt: string;
};

export const SOLUTIONS_HERO_DEFAULTS: SolutionsHeroData = {
  eyebrow: "SOLUTIONS",
  titleDesktop: "Solutions for progress that lasts",
  titleMobile: "Solutions for progress that lasts",
  body: "From securing the foundations of your business to creating better customer experiences and running critical platforms with confidence, we bring the expertise to move complex technology initiatives forward.",
  ctaLabel: "Book a call",
  ctaHref: "#contact",
  imageSrc: "/assets/images/cliffside-glass-pavilion.webp",
  imageAlt: "Enterprise Technology Solutions",
};

export function resolveSolutionsHeroData(config: HeroConfig): SolutionsHeroData {
  const merged = { ...HERO_DEFAULT_CONFIG, ...config };
  const useCustomTitle = merged.visionHeading !== HERO_DEFAULT_CONFIG.visionHeading;
  const useCustomBody = merged.visionBody !== HERO_DEFAULT_CONFIG.visionBody;
  const useCustomImg = merged.imageUrl !== HERO_DEFAULT_CONFIG.imageUrl;

  return {
    ...SOLUTIONS_HERO_DEFAULTS,
    titleDesktop: useCustomTitle ? merged.visionHeading : SOLUTIONS_HERO_DEFAULTS.titleDesktop,
    titleMobile: useCustomTitle ? merged.visionHeading : SOLUTIONS_HERO_DEFAULTS.titleMobile,
    body: useCustomBody ? merged.visionBody : SOLUTIONS_HERO_DEFAULTS.body,
    imageSrc: useCustomImg ? merged.imageUrl : SOLUTIONS_HERO_DEFAULTS.imageSrc,
  };
}
