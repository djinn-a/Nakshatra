// Single responsibility: F5 specification resolver for the Film Triptych ("Build · Live · Stay") variant.

import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { ProjectsConfig } from "../../../schema";

export function resolveFilmTriptychSpec(ctx: SpecResolveContext<ProjectsConfig>): SectionSpec {
  return {
    layout: verified("Pure-CSS --triptych-film 3-panel fluid accordion (Live · Build · Stay) with staggered editorial header"),
    containerWidth: verified("Header max-w-[1440px]; full-bleed 100svh sticky stage with 3 expanding clip-path panels"),
    heightPolicy: verified("720svh scroll track with sticky 100svh viewport and 100svh static thumbnail fallback"),
    alignment: verified("Flush-left desktop editorial for Live & Build; centered layout for mobile and Chapter III Stay"),
    spacing: verified("3-column horizontal desktop accordion / stacked vertical mobile accordion with gold 4-icon stats bar"),
    typography: verified("Playfair Display 48px/56px headings & wordmarks + DM Sans 19px/16px body copy"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("14px/16px resting card clip-path radius morphing to 0px full-bleed; gold #D8A44C/35 stats bar border"),
    effects: verified("Zero-JS compositor-only view-timeline clip-path accordion, media parallax & GPU translate3d word stagger"),
    media: { aspectRatio: verified("3 full-bleed editorial photography panels"), placement: verified("full-bleed"), assetStatus: "ok" },
    elementHierarchy: verified(["triptych-header", "3-panel-fluid-accordion", "vertical-verb-strips", "wordmark-lockup", "gold-stats-bar"]),
    responsiveRules: verified("Horizontal desktop (>=1024px) & vertical mobile/tablet (<1024px) pure-CSS keyframes + reduced-motion fallback"),
  };
}
