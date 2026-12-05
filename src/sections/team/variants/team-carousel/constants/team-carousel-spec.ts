// Single responsibility: SectionSpec metadata resolver for Team Carousel.
import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { TeamConfig } from "../../../schema";

export function resolveTeamCarouselSpec(ctx: SpecResolveContext<TeamConfig>): SectionSpec {
  return {
    layout: verified("Split 60/40 header above horizontal scroll-snap carousel with fractional right-edge peek & expandable frosted-glass bio cards"),
    containerWidth: verified("max-w-[1280px] (1400px on 2xl+) with 16px/32px/60px horizontal gutters"),
    heightPolicy: verified("Card height 400px (<1024px) -> 500px (>=1024px); intrinsic section height"),
    alignment: verified("60/40 split header aligned to bottom baseline on md+; snap-start portrait cards"),
    spacing: verified("Track gap 16px -> lg:24px; glass panel inset 16px with 16px->md:24px padding"),
    typography: verified("Mulish 600/700/800/500: 10px->16px eyebrow, 22px->48px H2, 16px->24px card name, 10px->12px role"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("24px card radius, 16px frosted glass panel radius, circular bordered prev/next controls"),
    effects: verified("Scale-105 portrait zoom + CSS grid-template-rows 0fr->1fr accordion + 100ms delayed opacity reveal"),
    media: {
      aspectRatio: verified("Vertical portrait cards (1 / 2 / 2.5 / 3.5 visible across breakpoints)"),
      placement: verified("full-bleed-card-backdrop"),
      assetStatus: "ok",
    },
    elementHierarchy: verified(["split-header", "scroll-snap-track", "team-member-card", "frosted-glass-bio", "carousel-controls"]),
    responsiveRules: verified("Tap-to-expand <768px, hover-to-expand >=768px; fractional card widths 100% / 2-up / 2.5-up / 3.5-up"),
  };
}
