// Single responsibility: Backward-safe merge of AboutConfig with AboutProduct defaults.
import { ABOUT_DEFAULT_CONFIG, type AboutConfig } from "../../../schema";
import { ABOUT_PRODUCT_DEFAULTS } from "../constants/about-product-defaults";

export function resolveAboutProductConfig(config: AboutConfig) {
  const c = { ...ABOUT_DEFAULT_CONFIG, ...config };
  const isDefaultBadge = !c.badgeLabel || c.badgeLabel === ABOUT_DEFAULT_CONFIG.badgeLabel;
  const isDefaultHeading = !c.heading || c.heading === ABOUT_DEFAULT_CONFIG.heading;

  return {
    eyebrow: isDefaultBadge ? ABOUT_PRODUCT_DEFAULTS.eyebrow : c.badgeLabel,
    title: isDefaultHeading ? ABOUT_PRODUCT_DEFAULTS.title : c.heading,
    description: c.supportingText || ABOUT_PRODUCT_DEFAULTS.description,
    imageSrc: c.bannerImage || ABOUT_PRODUCT_DEFAULTS.imageSrc,
    imageAlt: isDefaultHeading ? ABOUT_PRODUCT_DEFAULTS.imageAlt : c.heading,
  };
}
