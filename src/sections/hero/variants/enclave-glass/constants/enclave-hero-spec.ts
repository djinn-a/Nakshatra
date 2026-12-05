// Single responsibility: Section spec resolver for the Enclave Glass Hero variant.
import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { HeroConfig } from "../../../schema";

export function resolveEnclaveGlassSpec(ctx: SpecResolveContext<HeroConfig>): SectionSpec {
  return {
    layout: verified("100svh split frosted-glass SVG mask cutout hero (>=768px) switching via container query to a centered gold-arch stack (<=767px)"),
    containerWidth: verified("Full-bleed 100% container; 50.83% left copy / 49.17% right frosted glass seam"),
    heightPolicy: verified("100svh viewport shell with min-height 540px and aspect-safe vertical anchor"),
    alignment: verified("CSS Grid locked left-edge alignment between heading and subtitle, flush to the 50.83% glass seam"),
    spacing: verified("Container-relative cqi typography and fluid clamp vertical rhythm"),
    typography: verified("Playfair Display 700 (clamp 2.75rem–8.25rem via shared --eh-title-size) + DM Sans 400"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("2px frosted glass outline on desktop; 1.5px #d7b45b gold arch frame on mobile"),
    effects: verified("Inline SVG <mask> transparent text cutouts over backdrop-filter blur(15px) frosted glass"),
    media: { aspectRatio: verified("Full-bleed cover backdrop + 370:338 mobile arch portrait"), placement: verified("background"), assetStatus: "ok" },
    elementHierarchy: verified(["bg-scrim", "frosted-glass-svg-mask", "seam-flush-left-copy", "bottom-dome", "mobile-arch-stack"]),
    responsiveRules: verified("Container-query driven (@container 767px) with cqi-synced HTML & SVG typography across 320px–2560px+"),
  };
}
