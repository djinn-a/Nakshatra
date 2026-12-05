import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../shared/spec-helpers";
import type { AboutConfig } from "./schema";
import { resolveBentoShowcaseSpec } from "./variants/bento-showcase/constants/bento-spec";

export function resolveAboutSpec(ctx: SpecResolveContext<AboutConfig>): SectionSpec {
  if (ctx.variantId === "bento-showcase") return resolveBentoShowcaseSpec(ctx);
  return {
    layout: verified("Scroll-driven sticky stage with left-to-center unfurling pill, character-reveal editorial heading, and 2-wave 8-card push grid"),
    containerWidth: verified("max-w-[1160px] fluid stage with clamp(64px,7vw,120px) horizontal padding"),
    heightPolicy: verified("480svh scroll track on desktop (100svh sticky stage); 100svh settled snapshot in Compose Mode"),
    alignment: verified("Centered editorial heading & 2x4 gallery grid with optical-center pill crown"),
    spacing: verified("24px desktop card grid gaps, 12px mobile gaps"),
    typography: verified("DM Sans 16px mobile -> clamp(36px,4.4svh,44px) desktop editorial reveal"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("Theme-adaptive pill surface & rounded 10px/26px architectural card frames"),
    effects: verified("Pure-CSS view-timeline (--cards) pill unfurl, char illumination, 2-wave card push & data-bridge-out='card' match-cut emitter"),
    media: {
      aspectRatio: verified("86/97 mobile -> clamp(185px,24.5svh,240px) desktop portrait cards"),
      placement: verified("2x4-choreographed-card-grid"),
      assetStatus: "ok",
    },
    elementHierarchy: verified(["about-pill", "editorial-reveal-paragraph", "cards-grid-row-1", "cards-grid-row-2-with-bridge-anchor"]),
    responsiveRules: verified("Desktop (>=1024px) 480svh 2-wave push; Mobile (<1024px) compact sticky timeline; Compose Mode 100svh settled grid"),
  };
}
