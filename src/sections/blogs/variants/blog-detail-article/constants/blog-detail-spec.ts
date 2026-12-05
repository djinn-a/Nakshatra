// Single responsibility: F5 SectionSpec resolver for blogs:blog-detail-article.
import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { BlogsConfig } from "../../../schema";

export function resolveBlogDetailSpec(ctx: SpecResolveContext<BlogsConfig>): SectionSpec {
  return {
    layout: verified("Full-bleed to rounded hero banner + centered 1440px article shell + 5 rich block types + mid-article newsletter card"),
    containerWidth: verified("Hero max-w 1372px (lg+); article max-w 1440px with 16px/32px/56px horizontal padding"),
    heightPolicy: verified("Intrinsic article height; hero 208px mobile -> 340px md -> 497px lg"),
    alignment: verified("left"),
    spacing: verified("Hero pt 36/20/64px; article pt 32/48/56px pb 24/48px; topic gaps 20/40/56px"),
    typography: verified("Plus Jakarta Sans 700 (h1 20->40->48px, h2 20->32px, h3 16->20px) + Poppins 400/600/700"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("1px solid --bda-stroke on rounded-24px newsletter card and rounded-8px form controls"),
    effects: verified("Focus-revealed compact CAPTCHA with 450ms solving spinner, accessible status feedback & hover transitions"),
    media: { aspectRatio: verified("1372:497 hero banner"), placement: verified("top-centered"), assetStatus: "ok" },
    elementHierarchy: verified(["hero-banner", "breadcrumb", "article-title", "topic-sections", "inline-newsletter-card"]),
    responsiveRules: verified("Mobile <768px full-bleed hero + stacked newsletter -> md+ rounded hero -> lg+ 1372px hero & split newsletter row"),
  };
}
