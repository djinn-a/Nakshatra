import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../shared/spec-helpers";
import type { SiteMapConfig } from "./schema";

export function resolveSiteMapSpec(ctx: SpecResolveContext<SiteMapConfig>): SectionSpec {
  return {
    layout: verified("4-phase scroll-driven master site map with golden scan-line sweep, 6-pill radial orbit & heroic full-width expand"),
    containerWidth: verified("100svh sticky viewport; map expands from clamp(460px,44vw,640px) to calc(100vw - 240px)"),
    heightPolicy: verified("calc(395svh + 120px) desktop sticky track; auto stacked height on mobile (<1024px) & 100svh static preview"),
    alignment: verified("Centered editorial header + centered map canvas flanked by 3-left / 3-right curved orbital pills"),
    spacing: verified("120px desktop top header offset; curved --edge-x / --mid-x / --row-y pill trajectories"),
    typography: verified("Playfair Display 48px/68px (20px/28px mobile) + DM Sans 20px/32px subtitle & 20px pill labels"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("24px gold-outlined (#CA8522) pill badges with specular golden shimmer sheen"),
    effects: verified("Pure-CSS view-timeline + rAF JS fallback, dual golden laser scan-lines (80-96svh & 190-212svh) & pill shimmer"),
    media: {
      aspectRatio: verified("2170:725 landscape architectural master site map"),
      placement: verified("center-orbital-expand"),
      assetStatus: ctx.config.mapImageSrc ? "ok" : "placeholder",
    },
    elementHierarchy: verified(["editorial-header", "6-gold-shimmer-orbital-pills", "map-canvas-with-golden-scan-line", "mobile-pill-tray"]),
    responsiveRules: verified("Desktop (>=1024px) 4-phase sticky choreography; Mobile/Tablet (<1024px) stacked map + 2/3-col pill tray"),
  };
}
