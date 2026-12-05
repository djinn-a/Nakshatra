// Single responsibility: Resolves verified F5 SectionSpec metadata for lifestyle:panoramic-curtain.

import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { LifestyleConfig } from "../../../schema";

export function resolvePanoramicCurtainSpec(ctx: SpecResolveContext<LifestyleConfig>): SectionSpec {
  return {
    layout: verified("2-column responsive header above 4 stacked overflow-clipped panoramic curtain rows"),
    containerWidth: verified("max-w-[1320px] centered stage with px-4 sm:px-6 xl:px-0 horizontal framing"),
    heightPolicy: verified("280svh desktop / 250svh mobile sticky track; 100svh mid-reveal lock in static preview"),
    alignment: verified("Centered stack on mobile/tablet; left-aligned split header and icon-title/copy rows at >=1024px"),
    spacing: verified("Fluid --row-h clamp(86px..104px) mobile & clamp(98px..124px) desktop; 56px desktop header gap"),
    typography: verified("Playfair Display 24px->48px H2 & 14px->20px row titles; DM Sans 12px->20px subheading & body"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("1px theme-adaptive hairline top & bottom row dividers (--pc-border)"),
    effects: verified("120fps damped lerp + smoothstep rAF curtain-wipe with counter-translated stationary white copy"),
    media: {
      aspectRatio: verified("4 * var(--row-h) stitched full-width panorama sliced across 4 sequential rows"),
      placement: verified("bottom-up-curtain-panorama-slice"),
      assetStatus: "ok",
    },
    elementHierarchy: verified(["panoramic-header", "base-row-content", "stitched-panorama-curtain", "white-copy-twin"]),
    responsiveRules: verified("250svh centered rows below 1024px; 280svh split rows at >=1024px; static-preview mid-reveal lock"),
  };
}
