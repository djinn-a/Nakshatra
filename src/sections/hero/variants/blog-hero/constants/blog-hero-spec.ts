// Single responsibility: F5 SectionSpec resolver for hero:blog-hero.
import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { HeroConfig } from "../../../schema";

export function resolveBlogHeroSpec(ctx: SpecResolveContext<HeroConfig>): SectionSpec {
  return {
    layout: verified("Full-bleed curved banner hero with 40% scrim, centered 2-line heading, subtitle, and pill search bar"),
    containerWidth: verified("Full-bleed 100% viewport; content max-w 358px mobile -> 513px md+"),
    heightPolicy: verified("min-h 497px mobile -> h 540px md -> h 672px lg"),
    alignment: verified("center"),
    spacing: verified("pt 112px/160px/206px; stack gap 24px/32px; heading stack gap 12px/20px"),
    typography: verified("Plus Jakarta Sans 700 (24/32px -> 48/68px) + Poppins 400 (16/24px -> 20/32px)"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("Bottom convex SVG arc cutout (390x133 cubic bezier) seamlessly matching --bh-bg"),
    effects: verified("Live CustomEvent('ns:blog-search') cross-section filtering, Escape reset, smooth scroll to #blog-insights"),
    media: { aspectRatio: verified("Full-bleed cover"), placement: verified("background"), assetStatus: "ok" },
    elementHierarchy: verified(["curved-banner-backdrop", "hero-heading", "hero-subtitle", "blog-search-bar"]),
    responsiveRules: verified("Mobile <768px 497px/256px search -> Tablet 768px 540px/384px search -> Desktop >=1024px 672px"),
  };
}
