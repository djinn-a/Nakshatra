import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../shared/spec-helpers";
import type { TrustedByConfig } from "./schema";

export function resolveTrustedBySpec(ctx: SpecResolveContext<TrustedByConfig>): SectionSpec {
  return {
    layout: verified("Full-width centered heading above a seamless 4x-cloned pure-CSS infinite logo marquee"),
    containerWidth: verified("w-full edge-to-edge marquee track with overflow-hidden viewport"),
    heightPolicy: verified("Intrinsic content height with py-8 mobile and py-[60px] desktop padding"),
    alignment: verified("Centered uppercase heading; vertically centered flex marquee logo track"),
    spacing: verified("48px mobile logo gap scaling to 80px desktop gap; 24px -> 60px heading bottom margin"),
    typography: verified("text-xl font-bold uppercase leading-7 tracking-normal centered heading"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("Borderless full-bleed marquee surface"),
    effects: verified("Compositor-thread translate3d(-50%,0,0) marquee, hover/focus pause, grayscale-to-color hover transition, prefers-reduced-motion native horizontal scroll fallback"),
    media: {
      aspectRatio: verified("Intrinsic SVG logo ratio constrained to h-6 (24px) mobile -> h-10 (40px) desktop"),
      placement: verified("infinite-marquee-track"),
      assetStatus: "ok",
    },
    elementHierarchy: verified(["trusted-by-heading", "infinite-slider-region", "primary-logo-sequence", "decorative-clone-sequences"]),
    responsiveRules: verified("Mobile (<768px): 48px gaps, 24px logo height, py-8; Desktop (>=768px): 80px gaps, 40px logo height, py-[60px]"),
  };
}
