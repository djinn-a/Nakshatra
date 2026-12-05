// Single responsibility: Verified SectionSpec resolver for Split Contact Hero variant.
import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { HeroConfig } from "../../../schema";

export function resolveSplitContactHeroSpec(ctx: SpecResolveContext<HeroConfig>): SectionSpec {
  return {
    layout: verified("Asymmetric 2-column Contact Hero (42% text stack / 55% rounded-32px office photo at lg:1024px+, stacked below 1024px)"),
    containerWidth: verified("Outer max-w-[1440px] with inner max-w-[1280px] -> 2xl:1400px -> 3xl:1600px"),
    heightPolicy: verified("Intrinsic height with exact responsive image heights: 238px -> md:500px -> lg:420px -> xl:460px"),
    alignment: verified("Centered on mobile (<768px); left-aligned from md:768px upward"),
    spacing: verified("pt-72px, px-16px -> md:32px -> lg:60px; flex gap 24px -> lg:64px"),
    typography: verified("Mulish: eyebrow 10px/11px bold -> lg:16px semibold; H1 24px -> md:40px -> lg:48px -> xl:56px extrabold; subtitle 14px -> md:20px"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("32px (2rem) rounded image frame with layered elevation shadow"),
    effects: verified("Smooth 300ms Light/Dark theme surface and ink color transitions"),
    media: { aspectRatio: verified("Full-width cover card (238/500/420/460px)"), placement: verified("right-column-55-percent"), assetStatus: "ok" },
    elementHierarchy: verified(["contact-hero-eyebrow", "contact-hero-title", "contact-hero-description", "contact-hero-media"]),
    responsiveRules: verified("<768px centered stacked (238px img); 768-1023px left stacked (500px img); >=1024px 42%/55% split (420px/460px img)"),
  };
}
