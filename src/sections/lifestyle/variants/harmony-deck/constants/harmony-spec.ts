// Single responsibility: Resolves verified F5 SectionSpec metadata for lifestyle:harmony-deck.

import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { LifestyleConfig } from "../../../schema";

export function resolveHarmonyDeckSpec(ctx: SpecResolveContext<LifestyleConfig>): SectionSpec {
  return {
    layout: verified("3-column desktop sticky stage (left copy rail | 655px 3D stacked image reel | right copy rail); 3D tuck-and-reveal stacked card deck on mobile/tablet"),
    containerWidth: verified("max-w-[1343px] desktop stage with clamp(32px,6vw,120px) horizontal padding; full-width mobile deck with 16px/24px padding"),
    heightPolicy: verified("440svh desktop sticky track (100svh centered viewport); 225svh mobile sticky track; 100svh Frame-0 lock in Compose Mode"),
    alignment: verified("Centered Playfair heading; alternating right/left chapter copy rail on desktop; centered image-top cards on mobile/tablet"),
    spacing: verified("24px desktop stage column gap; 56px desktop heading-to-stage gap; clamp(20px,3svh,28px) mobile header-to-deck gap"),
    typography: verified("Playfair Display 20px->48px H2 & 18px->24px card titles; DM Sans 13px->20px subtitle & 13px->18px body"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("24px desktop reel radius; 14px/18px mobile card radius with 1px theme-adaptive hairline border"),
    effects: verified("Zero-re-render rAF GPU transform engine (translate3d, scale3d, opacity) with IntersectionObserver & prefers-reduced-motion fallback"),
    media: {
      aspectRatio: verified("655px x clamp(260px,43svh,368px) desktop reel; 54%/56% height photo frame on mobile/tablet cards"),
      placement: verified("center-3d-stacked-reel-and-mobile-deck"),
      assetStatus: "ok",
    },
    elementHierarchy: verified(["sticky-heading-block", "left-copy-rail", "center-3d-image-reel", "right-copy-rail", "mobile-3d-card-deck"]),
    responsiveRules: verified("Desktop (>=1024px) 440svh 3-col 3D reel; Tablet (640-1023px) & Mobile (<640px) 225svh 3D card deck; static-preview 100svh Frame-0 lock"),
  };
}
