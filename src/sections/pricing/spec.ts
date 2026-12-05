import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified, visualRef } from "../shared/spec-helpers";
import type { PricingConfig } from "./schema";

export function resolvePricingSpec(ctx: SpecResolveContext<PricingConfig>): SectionSpec {
  return {
    layout: verified("Clipped fixed-curtain viewport parallax hero with floating frosted-glass pricing card"),
    containerWidth: verified("Full-bleed 100% curtain window; inner stage rail max-w-[1440px]"),
    heightPolicy: visualRef("min-h-[580px] mobile -> min-h-[640px] tablet -> min-h-[700px] desktop (100svh static preview)"),
    alignment: verified("Centered card on <1024px, right-aligned card inside 1440px rail on >=1024px"),
    spacing: verified("Fluid padding 48px 16px (mobile) -> 72px 32px (tablet) -> 96px 60px (desktop)"),
    typography: verified("Subtitle Playfair Display (clamp 16px-24px); Price DM Sans Bold (clamp 30px-42px); Specs DM Sans / Playfair"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("24px radius glass card with 1px frosted outline and inset specular highlight"),
    effects: verified("clip-path: inset(0) + position: fixed curtain + pure-CSS view-timeline card glide (±28px to ±64px) + IO fallback + 3D tactile CTA"),
    media: { aspectRatio: verified("16:9 full-bleed"), placement: verified("fixed-curtain background"), assetStatus: "ok" },
    elementHierarchy: verified(["curtain-backdrop", "eyebrow-pill", "price-header", "tactile-3d-cta", "specs-table"]),
    responsiveRules: verified("Fluid min(100%, 400px) mobile card -> 440px tablet -> 460px right-aligned desktop inside 1440px ultrawide rail"),
  };
}
