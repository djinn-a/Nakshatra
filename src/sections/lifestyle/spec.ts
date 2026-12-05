import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../shared/spec-helpers";
import type { LifestyleConfig } from "./schema";
import { resolveHarmonyDeckSpec } from "./variants/harmony-deck/constants/harmony-spec";
import { resolvePanoramicCurtainSpec } from "./variants/panoramic-curtain/constants/panoramic-spec";

export function resolveLifestyleSpec(ctx: SpecResolveContext<LifestyleConfig>): SectionSpec {
  if (ctx.variantId === "harmony-deck") return resolveHarmonyDeckSpec(ctx);
  if (ctx.variantId === "panoramic-curtain") return resolvePanoramicCurtainSpec(ctx);
  return {
    layout: verified("12-column editorial split: 4-col sticky left header, 1-col desktop spacer, 7-col numbered difference list"),
    containerWidth: verified("max-w-7xl (1280px) centered with clamp(1.5rem,5vw,2.5rem) horizontal padding"),
    heightPolicy: verified("Auto-height flow section with standalone py-16 lg:py-24 vertical breathing room"),
    alignment: verified("Centered header on mobile/tablet; left-aligned sticky column + left-aligned numbered rows on desktop (>=1024px)"),
    spacing: verified("clamp(2rem,8vw,4rem) column gap; clamp(2.5rem,5vw,3rem) row padding; clamp(1.5rem,4vw,3rem) index-to-copy gap"),
    typography: verified("Playfair Display 20px->clamp(2rem,3.2vw,3rem) H2 & 16px->32px item headings; DM Sans 16px/14px->clamp(0.875rem,1.5vw,1rem) body"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("1px hairline dividers between rows (omitted on first item) + 32px gold eyebrow hairline"),
    effects: verified("Zero-JS CSS sticky left column (top: clamp(5rem,10vh,10rem)) + subtle pure-CSS row hover tint"),
    media: null,
    elementHierarchy: verified(["eyebrow-tag-hairline", "sticky-editorial-header", "numbered-index-marker", "difference-item-list"]),
    responsiveRules: verified("1-col stacked below 1024px; 4+1+7 sticky 12-col split at >=1024px; static sticky reset in thumbnail preview"),
  };
}
