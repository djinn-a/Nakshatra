// Single responsibility: SectionSpec metadata resolver for About Glass Hero.
import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { HeroConfig } from "../../../schema";

export function resolveAboutGlassHeroSpec(ctx: SpecResolveContext<HeroConfig>): SectionSpec {
  return {
    layout: verified("Full-bleed rounded banner image with bottom-left frosted glass overlay card and animated dual-arrow CTA button"),
    containerWidth: verified("max-w-[1280px] (1400px on 2xl+) with responsive 16px/32px/60px horizontal gutters"),
    heightPolicy: verified("Fixed responsive banner heights: 520px -> xs:560px -> sm:500px -> md:550px -> lg:650px"),
    alignment: verified("Bottom-left anchored glassmorphic card"),
    spacing: verified("Card inset 16px mobile -> 48px on 480px+; internal padding 24px 32px"),
    typography: verified("Mulish 500/700/300: 11px-12px eyebrow, 20px-32px H2, 14px-16px body, 15px-24px CTA"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("16px banner radius, 8px glass card radius with translucent border, 12px->6.4px CTA radius"),
    effects: verified("backdrop-filter blur(12px) glass card + dual-arrow flyOutRight/flyInLeft CSS keyframes on hover"),
    media: {
      aspectRatio: verified("Full-bleed cover banner"),
      placement: verified("background"),
      assetStatus: "ok",
    },
    elementHierarchy: verified(["banner-image", "dark-scrim", "glass-card", "eyebrow", "title", "body", "animated-cta"]),
    responsiveRules: verified("Custom 360px/480px/768px/1024px/1280px CSS Module breakpoints; full-width CTA <480px, auto width >=480px"),
  };
}
