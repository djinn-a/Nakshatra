// Single responsibility: F5 SectionSpec resolver for blogs:blog-insights.
import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { BlogsConfig } from "../../../schema";

export function resolveBlogInsightsSpec(ctx: SpecResolveContext<BlogsConfig>): SectionSpec {
  return {
    layout: verified("Interactive category tabs + mobile horizontal snap carousel transitioning to md+ vertical bordered editorial list"),
    containerWidth: verified("max-w 1320px centered; mobile edge-to-edge carousel -> md px-24 -> xl px-0"),
    heightPolicy: verified("Intrinsic content height"),
    alignment: verified("left"),
    spacing: verified("Section pt 64px pb 32px -> md pt 48px pb 80px -> lg px 56px; card gap 16px/24px/64px"),
    typography: verified("Plus Jakarta Sans 700/600 (heading 20->48px, card title 20px, index 24px) + Poppins 400/600"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("1px solid --bi-stroke; md+ rounded-24px list container with horizontal <hr> dividers"),
    effects: verified("WAI-ARIA roving tab focus, live CustomEvent search sync, rAF carousel scroll controls, arrow glide CTA"),
    media: { aspectRatio: verified("236:179 rounded-32px thumbnail"), placement: verified("inline-start"), assetStatus: "ok" },
    elementHierarchy: verified(["section-heading", "category-tablist", "articles-carousel-or-list", "carousel-navigation"]),
    responsiveRules: verified("Mobile <768px 320px snap cards + prev/next -> md+ vertical list -> lg+ horizontal right cluster & hidden nav"),
  };
}
