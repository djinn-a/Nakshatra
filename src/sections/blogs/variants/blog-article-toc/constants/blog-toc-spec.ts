// Single responsibility: F5 SectionSpec resolver for blogs:blog-article-toc.
import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { BlogsConfig } from "../../../schema";

export function resolveBlogArticleTocSpec(ctx: SpecResolveContext<BlogsConfig>): SectionSpec {
  return {
    layout: verified("Soft-gradient hero header + responsive banner + collapsible/sticky scroll-spy TOC + 8-block rail with comparison table, newsletter & media callout"),
    containerWidth: verified("Outer max-w 1440px (px 16/32/60px); inner container max-w 1280px (1400px 2xl)"),
    heightPolicy: verified("Intrinsic article height; banner 144px -> 256px sm -> 400px md -> 497px xl"),
    alignment: verified("left"),
    spacing: verified("Section pt 24/80px pb 56/80px; hero-body gap 20/80px; rail block gaps 20/40px"),
    typography: verified("Mulish 400/600/700/800 (H1 24->32->48px, H2 20->32px, H3 16->20px, body 14->18px)"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("1px solid --bat-border-card on TOC, comparison table, newsletter & media callout cards"),
    effects: verified("IntersectionObserver scroll-spy, smooth anchor jumps, hover-zoom media thumbnail & inline email validation"),
    media: { aspectRatio: verified("Responsive full-width banner + 320x192 media callout"), placement: verified("top-centered & inline"), assetStatus: "ok" },
    elementHierarchy: verified(["hero-header", "banner-image", "intro-text", "toc-sidebar", "content-blocks", "comparison-table", "inline-newsletter", "inline-media-callout"]),
    responsiveRules: verified("Mobile <768px stacked comparison cards + collapsible TOC accordion -> md+ 3-col grid table & 2-col callouts -> lg+ 320px sticky TOC + flex-1 rail"),
  };
}
