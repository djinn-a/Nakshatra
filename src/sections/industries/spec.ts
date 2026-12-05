import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../shared/spec-helpers";
import type { IndustriesConfig } from "./schema";

export function resolveIndustriesSpec(ctx: SpecResolveContext<IndustriesConfig>): SectionSpec {
  return {
    layout: verified("Centered eyebrow/heading/description header above full-bleed infinite marquee (md+) with left/right edge blur ovals (lg+) and mobile snap-scroll + prev/next arrows"),
    containerWidth: verified("Full-bleed carousel (-24px horizontal bleed); 814px heading max-width; 718px description max-width"),
    heightPolicy: verified("Intrinsic section height; cards intrinsic on <1024px and fixed 550px height on lg+"),
    alignment: verified("Centered header stack; left-aligned card content with top full-bleed media"),
    spacing: verified("32px/24px/64px mobile -> 56px/24px/80px md section padding; 24px -> 56px stack gap; 20px -> 24px card gap"),
    typography: verified("Plus Jakarta Sans (headings/card titles), Poppins (eyebrow/descriptions)"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("1px border + 8px radius on <1024px; borderless with soft elevation shadow on lg+; 16px -> 32px bottom media radius"),
    effects: verified("GPU -50% linear infinite marquee (md+) with hover/focus pause, 224x709.22px blur(24px) edge ovals (lg+), -2px card hover lift, prefers-reduced-motion scroll fallback"),
    media: {
      aspectRatio: verified("Full-bleed object-cover fill (256x192 mobile -> 384x320 desktop)"),
      placement: verified("card-top-media"),
      assetStatus: "ok",
    },
    elementHierarchy: verified(["industries-eyebrow", "industries-heading", "industries-description", "industries-marquee-carousel", "industries-mobile-nav"]),
    responsiveRules: verified("<768px: snap-x scroll, 256px cards, 192px media, 20px gap, prev/next arrows; >=768px: 35s infinite marquee, cloned track, 24px gap, desktop typography; >=1024px: 224x709.22px edge blurs, 384x550px borderless cards, 44px icon pill, mobile nav hidden"),
  };
}
