// Single responsibility: Backward-safe merge of CtaConfig with HDPE ProductGetStarted defaults.
import { CTA_DEFAULT_CONFIG, type CtaConfig } from "../../../schema";

export const PRODUCT_GET_STARTED_DEFAULTS = {
  eyebrowText: "GET STARTED",
  title: "Let's Build Stronger Infrastructure Together Contact Our Experts!",
  ctaText: "Request a Quote",
  ctaHref: "#contact",
  bgImageDesktopSrc: "/assets/images/golden-coastal-horizon.webp",
  bgImageMobileSrc: "/assets/images/misty-mountain-lake.webp",
} as const;

export function resolveProductGetStartedConfig(config: CtaConfig) {
  const c = { ...CTA_DEFAULT_CONFIG, ...config };
  const isDefaultTitle = !c.titleDesktop || c.titleDesktop === CTA_DEFAULT_CONFIG.titleDesktop;
  const isDefaultBgD = !c.bgImageDesktopSrc || c.bgImageDesktopSrc === CTA_DEFAULT_CONFIG.bgImageDesktopSrc;
  const isDefaultBgM = !c.bgImageMobileSrc || c.bgImageMobileSrc === CTA_DEFAULT_CONFIG.bgImageMobileSrc;

  return {
    eyebrowText: c.eyebrowText || PRODUCT_GET_STARTED_DEFAULTS.eyebrowText,
    title: isDefaultTitle ? PRODUCT_GET_STARTED_DEFAULTS.title : c.titleDesktop,
    ctaText: c.ctaText || PRODUCT_GET_STARTED_DEFAULTS.ctaText,
    ctaHref: c.ctaHref || PRODUCT_GET_STARTED_DEFAULTS.ctaHref,
    bgImageDesktopSrc: isDefaultBgD ? PRODUCT_GET_STARTED_DEFAULTS.bgImageDesktopSrc : c.bgImageDesktopSrc,
    bgImageMobileSrc: isDefaultBgM ? PRODUCT_GET_STARTED_DEFAULTS.bgImageMobileSrc : c.bgImageMobileSrc,
  };
}
