// Single responsibility: Merges saved AboutConfig with curated architectural Bento defaults safely.

import { ABOUT_DEFAULT_CONFIG, type AboutConfig } from "../../../schema";
import { BENTO_DEFAULTS } from "../constants/bento-defaults";

export function resolveBentoConfig(config: AboutConfig) {
  const c = { ...ABOUT_DEFAULT_CONFIG, ...config };
  return {
    eyebrow: c.badgeLabel && c.badgeLabel !== ABOUT_DEFAULT_CONFIG.badgeLabel ? c.badgeLabel : BENTO_DEFAULTS.eyebrow,
    heading: c.heading && c.heading !== ABOUT_DEFAULT_CONFIG.heading ? c.heading : BENTO_DEFAULTS.heading,
    supportingText: c.supportingText || BENTO_DEFAULTS.supportingText,
    ctaText: c.ctaText || BENTO_DEFAULTS.ctaText,
    ctaLink: c.ctaLink || BENTO_DEFAULTS.ctaLink,
    bannerImage: c.bannerImage || BENTO_DEFAULTS.bannerImage,
    portraitImage: c.portraitImage || BENTO_DEFAULTS.portraitImage,
    expertiseCard: {
      title: c.expertiseTitle || BENTO_DEFAULTS.expertiseCard.title,
      description: c.expertiseDescription || BENTO_DEFAULTS.expertiseCard.description,
      backgroundImage: c.expertiseBgImage || BENTO_DEFAULTS.expertiseCard.backgroundImage,
    },
    strengthCard: {
      stat: c.strengthStat || BENTO_DEFAULTS.strengthCard.stat,
      subtitle: c.strengthSubtitle || BENTO_DEFAULTS.strengthCard.subtitle,
      description: c.strengthDescription || BENTO_DEFAULTS.strengthCard.description,
    },
  };
}
