import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified, visualRef } from "../shared/spec-helpers";
import type { FaqConfig } from "./schema";

export function resolveFaqSpec(ctx: SpecResolveContext<FaqConfig>): SectionSpec {
  return {
    layout: verified("2-column sticky editorial header + pure-CSS :has() accordion stack"),
    containerWidth: verified("max-w-7xl (1280px)"),
    heightPolicy: visualRef("natural / auto"),
    alignment: verified("centered on mobile, left-aligned split on lg+"),
    spacing: verified("py-14 sm:py-28 lg:py-40 gap-10 lg:gap-20"),
    typography: verified("Heading Playfair Display (20px->52px); Body & Q&A DM Sans (14px->21px)"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("1px subtle card outline -> 1.5px accent outline when open; radius 20px"),
    effects: verified("Pure-CSS :has() grid-template-rows drawer + rotating bx:leaf SVG (-90deg -> 0deg) + breathing sprout badge"),
    media: null,
    elementHierarchy: verified(["pill-badge", "heading", "subtitle", "accordion-cards"]),
    responsiveRules: verified("Stacked centered column on <lg, sticky left column + right accordion stack on lg+"),
  };
}
