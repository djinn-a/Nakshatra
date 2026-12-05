// Single responsibility: Contact Wave Hero defaults & legacy placeholder asset guard.
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../../schema";

export interface ContactWaveHeroData {
  eyebrow: string;
  heading: string;
  description: string;
  desktopBgSrc: string;
  mobileBgSrc: string;
  bgAlt: string;
}

export const CONTACT_WAVE_DEFAULTS: ContactWaveHeroData = {
  eyebrow: "Contact Us",
  heading: "Get In Touch And Contact Us!",
  description:
    "Have a question or need a quote? Our team is here to provide the right solution for your requirements.",
  desktopBgSrc: "/assets/contact-us/hero-bg-desktop.png",
  mobileBgSrc: "/assets/contact-us/hero-bg-mobile.webp",
  bgAlt: "Customer assistance and contact overview",
};

const GENERIC_HERO_IMAGES = new Set([
  HERO_DEFAULT_CONFIG.imageUrl,
  "/assets/images/alpine-ridge-sunrise.webp",
]);

export function resolveContactWaveData(config: Partial<HeroConfig>): ContactWaveHeroData {
  const merged: HeroConfig = { ...HERO_DEFAULT_CONFIG, ...config };
  const isDefaultCopy = merged.heroTitle === HERO_DEFAULT_CONFIG.heroTitle;

  return {
    eyebrow: CONTACT_WAVE_DEFAULTS.eyebrow,
    heading: isDefaultCopy ? CONTACT_WAVE_DEFAULTS.heading : merged.heroTitle,
    description:
      merged.visionBody === HERO_DEFAULT_CONFIG.visionBody
        ? CONTACT_WAVE_DEFAULTS.description
        : merged.visionBody || CONTACT_WAVE_DEFAULTS.description,
    desktopBgSrc: GENERIC_HERO_IMAGES.has(merged.imageUrl)
      ? CONTACT_WAVE_DEFAULTS.desktopBgSrc
      : merged.imageUrl,
    mobileBgSrc: CONTACT_WAVE_DEFAULTS.mobileBgSrc,
    bgAlt: CONTACT_WAVE_DEFAULTS.bgAlt,
  };
}

