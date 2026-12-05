// Single responsibility: F5 SectionSpec resolver for Products section.
import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../shared/spec-helpers";
import type { ProductsConfig } from "./schema";

export function resolveProductsSpec(ctx: SpecResolveContext<ProductsConfig>): SectionSpec {
  return {
    layout: verified("Centered eyebrow/heading/description header above responsive 2-col->3-col desktop grid (lg+/xl+) and horizontal snap-scroll mobile carousel (<1024px)"),
    containerWidth: verified("Max 1440px container; 16px mobile header padding -> 60px desktop section padding"),
    heightPolicy: verified("Intrinsic section height; cards 270px mobile -> 396px desktop"),
    alignment: verified("Centered header; left-aligned card content with full-width top media"),
    spacing: verified("32px/64px mobile -> 60px desktop padding; 16px desktop grid gap; 20px mobile carousel gap"),
    typography: verified("Plus Jakarta Sans 600/700 (Heading 20px->48px, Card Title 16px->24px) + Poppins 400/600 (Eyebrow, Body, CTA)"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("0.8px->1.28px card border with accent hover tint; 12px->21px card radius; 8px->16px media radius"),
    effects: verified("Card border hover transition, Learn More arrow +4px slide, stretched card link target, smooth snap-x scroll with ResizeObserver/MutationObserver prev/next controls"),
    media: { aspectRatio: verified("250x131 mobile -> 100%x210 desktop object-cover"), placement: verified("card-top-media"), assetStatus: "ok" },
    elementHierarchy: verified(["products-eyebrow", "products-heading", "products-description", "products-desktop-grid", "products-mobile-carousel", "carousel-navigation"]),
    responsiveRules: verified("<1024px: 268x270 snap-scroll carousel + prev/next buttons; >=1024px: 2-col grid, 396px cards, carousel hidden; >=1280px: 3-col grid"),
  };
}
