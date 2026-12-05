// Single responsibility: Resolves verified F5 SectionSpec metadata for philosophy:louver-pillars.

import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { PhilosophyConfig } from "../../../schema";

export function resolveLouverPillarsSpec(ctx: SpecResolveContext<PhilosophyConfig>): SectionSpec {
  return {
    layout: verified("Zero-JS 420svh sticky stage pairing left editorial narrative with 4 desktop 3D louver pillars and 4 alternating mobile horizontal strips"),
    containerWidth: verified("max-w-[1440px] mobile/tablet; max-w-[1600px] lg / 1920px 2xl desktop edge-flush louver rail"),
    heightPolicy: verified("420svh desktop sticky scroll track (100svh sticky viewport); auto-height mobile flow; 100svh Frame-0 lock in static preview"),
    alignment: verified("Centered narrative above alternating left/right strips on <1024px; left-aligned narrative + right-aligned 4-column louver strip on >=1024px"),
    spacing: verified("48px mobile stack gap; 32px lg / 48px xl desktop narrative-to-louver gap; 16px title-to-copy stack"),
    typography: verified("Playfair Display 20px->48px H2 & 16px->30px rotated pillar labels; DM Sans 16px->20px word-illuminated narrative"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("2px desktop vertical / 1.09px mobile horizontal #CA8522 brass divider lines drawing in on scroll"),
    effects: verified("Pure-CSS view-timeline (--ns-louver-pillars): word-by-word illumination, rotateY(-48deg)/rotateX(-36deg) 3D louvers, optical zoom, gold->fg label ignite"),
    media: {
      aspectRatio: verified("4 staggered 63.5%-height desktop louver photo frames & 60%-width alternating mobile strips with seamless theme-adaptive fades"),
      placement: verified("right-4-pillar-3d-louver-strip"),
      assetStatus: "ok",
    },
    elementHierarchy: verified(["sticky-viewport", "editorial-narrative", "word-illumination-copy", "desktop-4-pillar-louvers", "mobile-4-alternating-strips"]),
    responsiveRules: verified("Desktop (>=1024px) 420svh 4-column vertical 3D louvers; Mobile (<1024px) 4 alternating horizontal strips; Static Preview 100svh settled Frame 0"),
  };
}

