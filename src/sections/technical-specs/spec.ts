import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../shared/spec-helpers";
import type { TechnicalSpecsConfig } from "./schema";

export function resolveTechnicalSpecsSpec(ctx: SpecResolveContext<TechnicalSpecsConfig>): SectionSpec {
  return {
    layout: verified("Centered eyebrow/heading/description header above a full-width responsive technical diagram visual"),
    containerWidth: verified("max-w-[1320px] centered container with 16px mobile and 60px desktop horizontal padding"),
    heightPolicy: verified("Intrinsic height; desktop diagram container fixed at 528px height, mobile fluid height"),
    alignment: verified("Centered header and diagram showcase"),
    spacing: verified("32px/16px mobile -> 64px/60px lg section padding; 24px -> 60px stack gap"),
    typography: verified("Plus Jakarta Sans (24px -> 48px bold heading) + Poppins (16px -> 18px description with lg pre-line)"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("16px rounded diagram frame; 1px stroke border in placeholder mode"),
    effects: verified("Smooth 300ms theme color transitions"),
    media: {
      aspectRatio: verified("Desktop 528px object-contain showcase; mobile fluid object-contain"),
      placement: verified("below-header-full-width"),
      assetStatus: "ok",
    },
    elementHierarchy: verified(["tech-specs-eyebrow", "tech-specs-heading", "tech-specs-description", "tech-specs-visual"]),
    responsiveRules: verified("<768px: mobile diagram image + 24px/28px H2; >=768px: 528px-tall desktop diagram; >=1024px: 48px/68px H2 + pre-line description"),
  };
}
