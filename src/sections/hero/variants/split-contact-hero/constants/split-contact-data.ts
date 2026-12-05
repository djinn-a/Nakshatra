// Single responsibility: Default blueprint copy & safe config merger for Split Contact Hero.
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../../schema";

export interface SplitContactHeroData {
  eyebrow: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const DEFAULT_HERO: SplitContactHeroData = {
  eyebrow: "LET'S TALK",
  title: "Tell us what you’re building.",
  description:
    "Whether you’re looking to modernise your technology, strengthen security, adopt AI or build a new digital solution, tell us what you’re working on. Our team will connect you with the right specialists.",
  imageSrc: "/assets/images/green-institutional-campus.webp",
  imageAlt: "Cordinit Office Contact",
};

export function resolveSplitContactHeroData(config?: Partial<HeroConfig>): SplitContactHeroData {
  const merged = { ...HERO_DEFAULT_CONFIG, ...config };
  const isDefaultTitle = !config?.heroTitle || config.heroTitle === HERO_DEFAULT_CONFIG.heroTitle;
  const isDefaultHeading = !config?.visionHeading || config.visionHeading === HERO_DEFAULT_CONFIG.visionHeading;
  const isDefaultBody = !config?.visionBody || config.visionBody === HERO_DEFAULT_CONFIG.visionBody;
  const isDefaultImg = !config?.imageUrl || config.imageUrl === HERO_DEFAULT_CONFIG.imageUrl;

  return {
    eyebrow: isDefaultTitle ? DEFAULT_HERO.eyebrow : merged.heroTitle,
    title: isDefaultHeading ? DEFAULT_HERO.title : merged.visionHeading,
    description: isDefaultBody ? DEFAULT_HERO.description : merged.visionBody,
    imageSrc: isDefaultImg ? DEFAULT_HERO.imageSrc : merged.imageUrl,
    imageAlt: DEFAULT_HERO.imageAlt,
  };
}
