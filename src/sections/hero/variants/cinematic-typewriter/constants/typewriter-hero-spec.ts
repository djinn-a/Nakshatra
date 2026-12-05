// Single responsibility: Section spec resolver for the Cinematic Typewriter Hero variant.
import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { HeroConfig } from "../../../schema";

export function resolveCinematicTypewriterSpec(ctx: SpecResolveContext<HeroConfig>): SectionSpec {
  return {
    layout: verified("100svh full-bleed Ken Burns image hero with bottom-left 2-line stage-up typewriter heading"),
    containerWidth: verified("Full-bleed 100% container; heading rail max-w-[1440px] with max-w-3xl text column"),
    heightPolicy: verified("100svh viewport shell with min-height 540px and safe-area bottom inset"),
    alignment: verified("bottom-left"),
    spacing: verified("Container-query fluid horizontal padding (1rem–4rem) and bottom inset (clamp 2.5rem–5rem)"),
    typography: verified("Cormorant Garamond 600 (Line 1 white) + Cormorant Garamond Italic 600 (Line 2 gold)"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("none"),
    effects: verified("Subtle 24s GPU Ken Burns image drift + 2-line stage-up typewriter + static-preview/reduced-motion freeze"),
    media: { aspectRatio: verified("16:9 full-bleed object-cover"), placement: verified("background"), assetStatus: "ok" },
    elementHierarchy: verified(["ken-burns-image-backdrop", "top-mobile-scrim", "bottom-cinematic-scrim", "stage-up-typewriter-h1"]),
    responsiveRules: verified("Container-query driven (@container max-width: 767px) with cqi fluid display scale across 320px–2560px+"),
  };
}
