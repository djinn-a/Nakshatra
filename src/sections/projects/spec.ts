import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../shared/spec-helpers";
import type { ProjectsConfig } from "./schema";
import { resolveFilmTriptychSpec } from "./variants/film-triptych/constants/triptych-spec";
import { resolveRelatedProjectsSpec } from "./variants/related-projects/constants/related-spec";

export function resolveProjectsSpec(ctx: SpecResolveContext<ProjectsConfig>): SectionSpec {
  if (ctx.variantId === "film-triptych") return resolveFilmTriptychSpec(ctx);
  if (ctx.variantId === "related-projects") return resolveRelatedProjectsSpec(ctx);
  if (ctx.variantId === "enclave-manifesto") {
    return {
      layout: verified("Pure-CSS --enclave-manifesto 6-chapter diagonal card-relay with warm-canvas morph"),
      containerWidth: verified("Full-bleed 100svh sticky stage; desktop cards 44vw x 80svh, editorial at left-[70vw]"),
      heightPolicy: verified("1180svh scroll track with sticky 100svh viewport"),
      alignment: verified("Split diagonal card stage + right-aligned desktop / bottom-stacked mobile editorial"),
      spacing: verified("9.2% / 38% scaled view-timeline relay intervals across 6 chapters"),
      typography: verified("Playfair Display clamp(26px,2.55vw,48px) + DM Sans 20px/16px"),
      colors: verified(ctx.resolvedTokens),
      borders: verified("24px desktop / 22px tablet / 20px mobile card radius morphing to 86px/72px resting badges"),
      effects: verified("Zero-JS view-timeline diagonal translate3d/scale/clip-path relay + canvas opacity morph"),
      media: { aspectRatio: verified("Full-bleed Card 01 morphing to 44vw x 80svh portrait cards"), placement: verified("full-bleed"), assetStatus: "ok" },
      elementHierarchy: verified(["warm-canvas", "6-card-diagonal-relay", "hero-overlay", "6-editorial-copy-panels"]),
      responsiveRules: verified("Dedicated desktop (>=1024px), tablet (768-1023px), and mobile (<768px) pure-CSS keyframes"),
    };
  }
  return {
    layout: verified("Pure-CSS --lifestyle-scroll 5-card full-screen vertical stack with Fluid Ink editorial header"),
    containerWidth: verified("Header max-w-[1313px]; full-bleed sharp-cornered (0px) 100% card stage"),
    heightPolicy: verified("600svh desktop / 480svh mobile sticky 100svh viewport"),
    alignment: verified("center mobile / split-left-right desktop"),
    spacing: verified("60px desktop / 40px mobile card travel gap"),
    typography: verified("Playfair Display 48px/36px/20px + DM Sans 20px/16px"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("Sharp 0px corners with clip-path inset(0% 6% 0% 6%) exit"),
    effects: verified("Fluid Ink gradient text sweep + compositor-only translate3d/clip-path 5-card scroll deck"),
    media: { aspectRatio: verified("Full-bleed 100svh slide cards"), placement: verified("full-bleed"), assetStatus: "ok" },
    elementHierarchy: verified(["lifestyle-header", "fluid-ink-accent", "5-card-scroll-stage"]),
    responsiveRules: verified("480svh mobile/tablet (<1024px) & 600svh desktop (>=1024px) pure-CSS view-timeline"),
  };
}
