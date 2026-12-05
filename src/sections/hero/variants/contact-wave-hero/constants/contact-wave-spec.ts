// Single responsibility: Verified SectionSpec resolver for Contact Wave Hero variant.
import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { HeroConfig } from "../../../schema";

export function resolveContactWaveSpec(ctx: SpecResolveContext<HeroConfig>): SectionSpec {
  return {
    layout: verified("Full-bleed responsive contact hero with mobile/desktop photography, centered eyebrow/H1/description, and bottom concave SVG wave overlay"),
    containerWidth: verified("Full-bleed 100%; foreground copy max-w-2xl (md) -> max-w-4xl (lg+)"),
    heightPolicy: verified("Intrinsic mobile/tablet padding (pt-140 pb-64 -> md pt-200) expanding to min-h-[672px] on lg+"),
    alignment: verified("Centered vertical stack (items-center text-center)"),
    spacing: verified("px-16 sm:px-24, pt-140 pb-64 -> md:pt-200 -> lg:pt-240 lg:pb-112; copy gap-16 md:gap-20"),
    typography: verified("Plus Jakarta Sans 700 H1 (20px -> 24px -> 48px) + Poppins 600 eyebrow (10px -> 16px) & 400 body (14px -> 18px)"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("Concave SVG wave edge (2160x371 mobile Q-bezier, 2160x200 desktop C-bezier) filled with adaptive surface color"),
    effects: verified("Static high-LCP backdrop with smooth theme-adaptive surface transition on bottom wave"),
    media: { aspectRatio: verified("1440:783 desktop / 390:345 mobile full-bleed cover"), placement: verified("background"), assetStatus: "ok" },
    elementHierarchy: verified(["contact-hero-banner", "contact-hero-waves", "contact-hero-eyebrow", "contact-hero-heading", "contact-hero-description"]),
    responsiveRules: verified("<768px: mobile backdrop object-bottom + 2160x371 wave + nowrap 20px/24px H1; >=768px: desktop backdrop object-top + 2160x200 wave + 48px H1; >=1024px: 672px min-height"),
  };
}

