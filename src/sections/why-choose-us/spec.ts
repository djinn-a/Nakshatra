import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../shared/spec-helpers";
import type { WhyChooseUsConfig } from "./schema";

export function resolveWhyChooseUsSpec(ctx: SpecResolveContext<WhyChooseUsConfig>): SectionSpec {
  return {
    layout: verified("Centered eyebrow/heading/description header above a responsive 1-col (mobile/tablet) to 2-col (lg+) card grid"),
    containerWidth: verified("max-w-[1320px] centered container with 658px heading max-width and 718px description max-width"),
    heightPolicy: verified("Intrinsic section height; cards min-h-[200px] on mobile/tablet and fixed 240px height on lg+"),
    alignment: verified("Centered header stack; card watermark anchored bottom-left and copy offset right (42% mobile -> 38% lg -> 295px xl)"),
    spacing: verified("32px/16px mobile -> 56px/24px md section padding; 24px -> 56px stack gap; 12px -> 32px grid gap"),
    typography: verified("Plus Jakarta Sans (headings/mobile watermark), Poppins (eyebrow/body), IBM Plex Sans (166.57px lg+ watermark)"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("Borderless image cards with 12px radius (mobile/md) scaling to 24px radius (lg+)"),
    effects: verified("4-stop horizontal dark gradient scrim over lazy-loaded cover media + smooth 300ms theme color transitions"),
    media: {
      aspectRatio: verified("Full-bleed object-cover fill (644x240 target slot on desktop)"),
      placement: verified("card-background-layer"),
      assetStatus: "ok",
    },
    elementHierarchy: verified(["why-choose-us-eyebrow", "why-choose-us-heading", "why-choose-us-description", "why-choose-us-card-grid"]),
    responsiveRules: verified("<768px: 1-col 12px gap, ml-42% bottom-aligned copy, 92.6px watermark; >=768px: 32px gap, 48px heading; >=1024px: 2-col, 240px cards, 166.57px IBM Plex watermark, left-38% copy; >=1280px: left-295px max-w-320px copy"),
  };
}
