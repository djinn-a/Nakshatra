// Single responsibility: Verified SectionSpec resolver for Category Wave Hero variant.
import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { HeroConfig } from "../../../schema";

export function resolveCategoryWaveSpec(ctx: SpecResolveContext<HeroConfig>): SectionSpec {
  return {
    layout: verified("Full-bleed responsive hero with curved desktop SVG wave veil, dual-placement Client Served card, slingshot CTA, and 4-stat bar"),
    containerWidth: verified("Full-bleed 100%; foreground shell px-16 mobile -> px-60 lg+"),
    heightPolicy: verified("Intrinsic mobile/tablet with 460px top media -> 876px min-height on lg+"),
    alignment: verified("Bottom-aligned 2-column split on lg+ (left copy, right client badge + stats)"),
    spacing: verified("mt-340 rounded-t-40 mobile -> pt-442 pb-42 px-60 lg+"),
    typography: verified("Plus Jakarta Sans 700 (headings/stat values) + Poppins 400/600 (breadcrumbs, body, labels)"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("40px top sheet radius on mobile; 12px radius + 1px border on Client Served badge"),
    effects: verified("1.45s Slingshot + SVG SMIL droplet morph CTA + smooth Light/Dark color transitions"),
    media: { aspectRatio: verified("1440:580 cover"), placement: verified("background"), assetStatus: "ok" },
    elementHierarchy: verified(["wave-background", "wave-client-card-mobile", "wave-content", "wave-client-card-desktop", "wave-stats"]),
    responsiveRules: verified("<768px: 460px photo + rounded-t-40 sheet + -40px Y-shift + 2-col stats; 768-1023px: Y-shift reset + desktop type; >=1024px: full-height photo + SVG wave veil + 2-col flex; >=1280px: 739px right column + 4-col horizontal stats row"),
  };
}
