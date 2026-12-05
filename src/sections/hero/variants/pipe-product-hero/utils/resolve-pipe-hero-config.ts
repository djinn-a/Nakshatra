// Single responsibility: Backward-safe merge of HeroConfig with HDPE PipeProductHero defaults.
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../../schema";
import { PIPE_HERO_DEFAULTS } from "../constants/pipe-hero-defaults";

export function resolvePipeHeroConfig(config: HeroConfig) {
  const c = { ...HERO_DEFAULT_CONFIG, ...config };
  const isDefaultTitle = !c.heroTitle || c.heroTitle === HERO_DEFAULT_CONFIG.heroTitle;
  const isDefaultBody = !c.visionBody || c.visionBody === HERO_DEFAULT_CONFIG.visionBody;
  const isDefaultImg = !c.imageUrl || c.imageUrl === HERO_DEFAULT_CONFIG.imageUrl;

  return {
    title: isDefaultTitle ? PIPE_HERO_DEFAULTS.title : c.heroTitle,
    description: isDefaultBody ? PIPE_HERO_DEFAULTS.description : c.visionBody,
    bannerImage: isDefaultImg ? PIPE_HERO_DEFAULTS.bannerImage : c.imageUrl,
    mobileBannerImage: isDefaultImg ? PIPE_HERO_DEFAULTS.mobileBannerImage : c.imageUrl,
    bannerImageAlt: isDefaultTitle ? PIPE_HERO_DEFAULTS.bannerImageAlt : c.heroTitle,
    ctaText: PIPE_HERO_DEFAULTS.ctaText,
    ctaLink: PIPE_HERO_DEFAULTS.ctaLink,
    breadcrumbItems: PIPE_HERO_DEFAULTS.breadcrumbItems,
    statsBadge: PIPE_HERO_DEFAULTS.statsBadge,
  };
}
