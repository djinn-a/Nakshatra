import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../shared/spec-helpers";
import type { GalleryConfig } from "./schema";

export function resolveGallerySpec(ctx: SpecResolveContext<GalleryConfig>): SectionSpec {
  const isSpotlight = ctx.variantId === "editorial-spotlight";
  return {
    layout: verified(
      isSpotlight
        ? "Editorial split header with category tabs, cinematic 16:9 spotlight stage, thumbnail filmstrip rail & fullscreen lightbox"
        : "Adaptive 2-col wide / 3-col collection cards with inline preview thumb strip, controls, mobile CSS scroll-snap carousel & lightbox",
    ),
    containerWidth: verified("max-w-[1160px] centered container with fluid horizontal padding"),
    heightPolicy: verified("Intrinsic auto height across desktop, tablet & mobile; zero scroll-hijacking"),
    alignment: verified(isSpotlight ? "Left-aligned editorial header with right tab bar & full-bleed stage" : "Centered editorial header with balanced multi-column card grid"),
    spacing: verified("Consistent 20px–56px vertical rhythm and 8px–40px responsive grid/strip gaps"),
    typography: verified("Playfair Display 30px–48px heading + DM Sans 16px–20px subtitle & UI labels"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("1px subtle theme-adaptive surface borders with gold (#CA8522) active accents"),
    effects: verified("Consistent cubic-bezier(0.22,1,0.36,1) 380ms image crossfades, hover micro-lift & @starting-style native <dialog> lightbox"),
    media: {
      aspectRatio: verified(isSpotlight ? "4:3 mobile -> 16:10 tablet -> 16:9 desktop stage" : "Wide hero frame + 2/3-col preview thumbs"),
      placement: verified(isSpotlight ? "cinematic-stage-with-filmstrip" : "collection-card-grid"),
      assetStatus: ctx.config.collections?.length ? "ok" : "placeholder",
    },
    elementHierarchy: verified(isSpotlight ? ["editorial-header", "category-tabs", "spotlight-stage", "filmstrip-rail", "lightbox-dialog"] : ["editorial-header", "collection-cards-grid", "mobile-snap-carousel", "lightbox-dialog"]),
    responsiveRules: verified("Desktop (>=1024px) full layout; Mobile/Tablet (<1024px) native CSS scroll-snap carousel/filmstrip with identical motion timing"),
  };
}
