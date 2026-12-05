import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../shared/spec-helpers";
import type { HeroConfig } from "./schema";
import { resolveAboutGlassHeroSpec } from "./variants/about-glass-hero/constants/about-hero-spec";
import { resolveBentoExpandSpec } from "./variants/bento-expand/constants/bento-hero-spec";
import { resolveBlogHeroSpec } from "./variants/blog-hero/constants/blog-hero-spec";
import { resolveCategoryWaveSpec } from "./variants/category-wave/constants/wave-spec";
import { resolveCinematicTypewriterSpec } from "./variants/cinematic-typewriter/constants/typewriter-hero-spec";
import { resolveContactWaveSpec } from "./variants/contact-wave-hero/constants/contact-wave-spec";
import { resolveCurvedSplitSpec } from "./variants/curved-split/constants/curved-hero-spec";
import { resolveEnclaveGlassSpec } from "./variants/enclave-glass/constants/enclave-hero-spec";
import { resolveProductHeroSpec } from "./variants/product-hero/constants/product-hero-spec";
import { resolveSplitContactHeroSpec } from "./variants/split-contact-hero/constants/split-contact-spec";

export function resolveHeroSpec(ctx: SpecResolveContext<HeroConfig>): SectionSpec {
  if (ctx.variantId === "enclave-glass") return resolveEnclaveGlassSpec(ctx);
  if (ctx.variantId === "cinematic-typewriter") return resolveCinematicTypewriterSpec(ctx);
  if (ctx.variantId === "bento-expand") return resolveBentoExpandSpec(ctx);
  if (ctx.variantId === "curved-split") return resolveCurvedSplitSpec(ctx);
  if (ctx.variantId === "product-hero") return resolveProductHeroSpec(ctx);
  if (ctx.variantId === "category-wave") return resolveCategoryWaveSpec(ctx);
  if (ctx.variantId === "contact-wave-hero") return resolveContactWaveSpec(ctx);
  if (ctx.variantId === "split-contact-hero") return resolveSplitContactHeroSpec(ctx);
  if (ctx.variantId === "blog-hero") return resolveBlogHeroSpec(ctx);
  if (ctx.variantId === "about-glass-hero") return resolveAboutGlassHeroSpec(ctx);
  return {
    layout: verified("100svh pure-CSS scroll-driven 300:365 SVG oval arch portal veil with dual-color clipped title & vision subcopy"),
    containerWidth: verified("Full-bleed 100% viewport; vision copy max-w-2xl"),
    heightPolicy: verified("100svh sticky viewport track"),
    alignment: verified("center"),
    spacing: verified("Dynamic --arch-top & --vision-gap CSS clamp tokens"),
    typography: verified("Playfair Display 500/600 (Arch Title & Vision H2) + DM Sans 400 (Vision Body)"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("300:365 SVG evenodd oval arch cutout"),
    effects: verified("CSS view-timeline scale3d arch expansion + media settle + rAF Safari/Firefox fallback"),
    media: { aspectRatio: verified("16:9 full-bleed"), placement: verified("background"), assetStatus: "ok" },
    elementHierarchy: verified(["media-stage", "arch-inverted-title", "arch-portal-veil", "vision-subcopy"]),
    responsiveRules: verified("Fluid clamp/svh arch tokens (mobile 60vw/33svh/256px -> md 49svh/44vw/485px)"),
  };
}
