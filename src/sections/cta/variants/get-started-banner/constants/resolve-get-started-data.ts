// Single responsibility: Guard Get Started Banner against stale generic placeholder assets.
import { CTA_DEFAULT_CONFIG, type CtaConfig } from "../../../schema";

const LEGACY_PLACEHOLDERS = new Set([
  "/assets/images/alpine-ridge-sunrise.webp",
  "/assets/images/cliffside-glass-pavilion.webp",
  "/assets/images/foothills-residential-villa.webp",
]);

function pickAsset(value: string | undefined, fallback: string): string {
  if (!value || LEGACY_PLACEHOLDERS.has(value)) return fallback;
  return value;
}

export function resolveGetStartedData(config: Partial<CtaConfig>): CtaConfig {
  const merged: CtaConfig = { ...CTA_DEFAULT_CONFIG, ...config };
  const card = { ...CTA_DEFAULT_CONFIG.card, ...config.card };

  return {
    ...merged,
    bgImageDesktopSrc: pickAsset(merged.bgImageDesktopSrc, CTA_DEFAULT_CONFIG.bgImageDesktopSrc),
    bgImageMobileSrc: pickAsset(merged.bgImageMobileSrc, CTA_DEFAULT_CONFIG.bgImageMobileSrc),
    mockupImageSrc: pickAsset(merged.mockupImageSrc, CTA_DEFAULT_CONFIG.mockupImageSrc),
    card: { ...card, imageSrc: pickAsset(card.imageSrc, CTA_DEFAULT_CONFIG.card.imageSrc) },
  };
}

