// Single responsibility: Section spec resolver for the Curved Split Hero variant.
import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { HeroConfig } from "../../../schema";

export function resolveCurvedSplitSpec(ctx: SpecResolveContext<HeroConfig>): SectionSpec {
  return {
    layout: verified("100svh theme-adaptive split hero with concave inline SVG clipPath cutout (58% right desktop, 240px curved top mobile), leaf slingshot CTA, and 3-stat strip"),
    containerWidth: verified("Full-bleed 100% container; max-w-7xl inner grid with 638px left copy column"),
    heightPolicy: verified("100svh viewport shell with static-preview parity override"),
    alignment: verified("Bottom-aligned mobile stack transitioning to vertically centered left-aligned desktop composition"),
    spacing: verified("Container-query responsive padding (16px/24px -> 48px/80px) and 20px–32px vertical rhythm"),
    typography: verified("Plus Jakarta Sans 700 (24px -> 40px -> 48px) + Poppins 400/600 (body, leaf CTA, and stats)"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("Leaf CTA radius (24px 0 24px 0) and 1px theme-token top divider above stats"),
    effects: verified("Inline useId() SVG objectBoundingBox clipPath + 1.45s GPU CSS keyframes & SMIL droplet morph CTA"),
    media: { aspectRatio: verified("58% right-bleed desktop / 240px curved mobile header"), placement: verified("right-split"), assetStatus: "ok" },
    elementHierarchy: verified(["curved-svg-graphic", "3-line-heading", "lead-description", "slingshot-leaf-cta", "3-stat-strip"]),
    responsiveRules: verified("Container-query driven (@container 390px, 640px, 768px, 1024px) across 320px–2560px+"),
  };
}
