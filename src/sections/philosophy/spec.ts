import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../shared/spec-helpers";
import type { PhilosophyConfig } from "./schema";
import { resolveLouverPillarsSpec } from "./variants/louver-pillars/constants/louver-spec";
import { resolvePrinciplesGridSpec } from "./variants/principles-grid/constants/principles-spec";

export function resolvePhilosophySpec(ctx: SpecResolveContext<PhilosophyConfig>): SectionSpec {
  if (ctx.variantId === "louver-pillars") return resolveLouverPillarsSpec(ctx);
  if (ctx.variantId === "principles-grid") return resolvePrinciplesGridSpec(ctx);
  return {
    layout: verified("Sticky 100svh stage over 800svh track: split header + Sanctuary Shift manifesto above a 2-column 3D Concave Image Drum (left) and 3D Barrel Cylinder Roller (right)"),
    containerWidth: verified("max-w-[1360px] fluid stage with px-4 sm:px-6 md:px-12 lg:px-14"),
    heightPolicy: verified("800svh scroll track on desktop (560svh mobile) with 100svh sticky stage; 100svh settled Frame-0 snapshot in static preview"),
    alignment: verified("Split header row above balanced 46%/54% 3D drum & barrel cylinder stage with centered scroll-end convergence bridge"),
    spacing: verified("gap-6 sm:gap-7 lg:gap-12 between image drum and barrel cylinder"),
    typography: verified("Playfair Display heading (1.5rem -> 46px) & pillar titles (20px -> 31px) paired with DM Sans manifesto & body copy"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("Warm linen press manifesto card with corner hairlines, botanical compass SVG ring, and theme-adaptive pill badges"),
    effects: verified("CSS view-timeline (--philosophy) entrance/convergence + rAF 3D barrel/concave-drum transforms + timed mist-phrase AQI 480->37 counter"),
    media: {
      aspectRatio: verified("194/113 desktop 3D concave image drum framing 5 botanical architectural SVG illustrations"),
      placement: verified("left-3d-concave-image-drum"),
      assetStatus: "ok",
    },
    elementHierarchy: verified(["sunbeam-layer", "philosophy-header", "sanctuary-shift-manifesto", "concave-image-drum", "barrel-cylinder-roller", "leaf-convergence-bridge"]),
    responsiveRules: verified("Desktop (>=1024px) 800svh 2-column 3D cylinder + spine rail; Mobile (<1024px) 560svh stacked 3D drum; Static Preview 100svh settled Tab 0"),
  };
}
