// Single responsibility: SectionSpec metadata resolver for Principles Grid.
import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { PhilosophyConfig } from "../../../schema";

export function resolvePrinciplesGridSpec(ctx: SpecResolveContext<PhilosophyConfig>): SectionSpec {
  return {
    layout: verified("Split 50/50 header above mobile stacked divider list transitioning to 2x2 CSS grid with 01-04 background watermarks"),
    containerWidth: verified("max-w-[1280px] (1400px on 2xl+) with 16px/32px/60px horizontal gutters"),
    heightPolicy: verified("Intrinsic content height with responsive vertical rhythm"),
    alignment: verified("Left-aligned eyebrow/H2 and bottom-aligned intro paragraph on md+"),
    spacing: verified("Header gap 16px->64px; grid column-gap 64px, row-gap 64px->80px"),
    typography: verified("Mulish 600/700/800/400: 10px->16px eyebrow, 22px->48px H2, 75px->120px watermarks, 14px->24px H3"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("1px subtle bottom divider between mobile items, removed on md+ 2x2 grid"),
    effects: verified("Theme-adaptive surface/ink transitions (300ms ease)"),
    media: {
      aspectRatio: verified("Typography-only editorial grid (no imagery)"),
      placement: verified("none"),
      assetStatus: "ok",
    },
    elementHierarchy: verified(["split-header", "eyebrow", "heading", "intro-copy", "principles-grid", "watermark-numeral", "principle-copy"]),
    responsiveRules: verified("Custom 360px/480px/768px/1024px CSS Module breakpoints; inline watermark <768px -> absolute behind heading >=768px"),
  };
}
