// Single responsibility: F5 SectionSpec resolver for Product Hero variant.
import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { HeroConfig } from "../../../schema";

export function resolveProductHeroSpec(ctx: SpecResolveContext<HeroConfig>): SectionSpec {
  return {
    layout: verified("Full-viewport split hero: stacked centered mobile -> 1024px+ 2-column grid (488px copy + fluid visual stage) with 2 floating trust cards"),
    containerWidth: verified("Max 1440px container; 16px -> 24px -> 32px -> 60px horizontal padding"),
    heightPolicy: verified("min-h-screen (100svh) with 150px mobile / 180px desktop top clearance"),
    alignment: verified("Centered stack <1024px; left-aligned copy + right-aligned media stage >=1024px"),
    spacing: verified("40px vertical mobile gap; 32px desktop / 96px xl grid gap; 24px content stack gap"),
    typography: verified("Plus Jakarta Sans 700 (H1 24px->48px) + Poppins 400/600 (Breadcrumb, Body 16px->18px, CTA 14px->16px)"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("Leaf CTA (24px top-left & bottom-right radius); 4px->12px floating info card borders"),
    effects: verified("4s/4.5s infinite floating trust cards + 1.45s slingshot droplet SMIL CTA animation with prefers-reduced-motion fallback"),
    media: { aspectRatio: verified("580:580 (lg) -> 640:620 (2xl) product visual"), placement: verified("right-split"), assetStatus: "ok" },
    elementHierarchy: verified(["breadcrumb", "hero-heading", "hero-description", "slingshot-cta", "hero-media", "floating-help-card", "floating-clients-card"]),
    responsiveRules: verified("<1024px: single column centered, mobile badge names/sizes; >=1024px: 2-col grid, desktop badge variants; >=1280px: 60px padding & 48px avatars; >=1440px: 640x620 media stage"),
  };
}
