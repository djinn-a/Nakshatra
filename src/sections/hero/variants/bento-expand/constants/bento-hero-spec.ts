// Single responsibility: Section spec resolver for the 4-phase Bento Expand Hero variant.

import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { HeroConfig } from "../../../schema";

export function resolveBentoExpandSpec(ctx: SpecResolveContext<HeroConfig>): SectionSpec {
  return {
    layout: verified("4-phase CSS scroll-driven stadium pill hero expanding to fullscreen, 5-card bento collage, and rising results panel"),
    containerWidth: verified("Full-bleed 100% track; heading max-w-[705px]; results inner max-w-[1000px]"),
    heightPolicy: verified("520svh desktop / 440svh mobile sticky 100svh viewport track; 100svh static-preview Frame 0"),
    alignment: verified("center"),
    spacing: verified("Dynamic --heading-gap (56px) and 20px bento column gaps"),
    typography: verified("Playfair Display 600/700 (H1, Results H2, Odometer digits) + DM Sans 400/600 (lead copy & card labels)"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("999px stadium pill morphing to 0px sharp bento cards; 32px -> 0px rising results panel"),
    effects: verified("CSS view-timeline (--bento-hero) 4-phase choreography + rAF fallback + 85% scroll odometer digit reels"),
    media: { aspectRatio: verified("5-image bento collage (16:9 center pill + four 2-column vertical cards)"), placement: verified("foreground"), assetStatus: "ok" },
    elementHierarchy: verified(["hero-heading", "center-pill-hero", "left-bento-rail", "right-bento-rail", "stage-dim-veil", "results-odometer-panel"]),
    responsiveRules: verified("Desktop >=1024px 3-column bento track; Mobile <1024px top/bottom 2-card rails around center hero"),
  };
}
