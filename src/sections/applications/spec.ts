import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../shared/spec-helpers";
import type { ApplicationsConfig } from "./schema";

export function resolveApplicationsSpec(ctx: SpecResolveContext<ApplicationsConfig>): SectionSpec {
  return {
    layout: verified("Centered eyebrow/heading/description header above a split left showcase image + right persistent 2-column numbered grid"),
    containerWidth: verified("max-w-[1320px] centered container with 1030px header description max-width"),
    heightPolicy: verified("Intrinsic height; showcase image 358x260 mobile -> 578x420 md/lg"),
    alignment: verified("Centered header; vertical stack on <1024px, horizontal center-aligned split row on lg+"),
    spacing: verified("32px/16px mobile -> 60px/24px md -> 60px lg padding; 24px -> 80px split gap; 16px -> 24px grid gap"),
    typography: verified("Plus Jakarta Sans bold (20px -> 48px H2, 16px -> 20px items) + Poppins regular (14px -> 16px item copy)"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("Rounded 20px showcase image frame"),
    effects: verified("Smooth 300ms theme color transitions"),
    media: {
      aspectRatio: verified("358x260 mobile, 578x420 desktop"),
      placement: verified("split-left-column"),
      assetStatus: "ok",
    },
    elementHierarchy: verified(["applications-eyebrow", "applications-heading", "applications-description", "applications-image", "applications-grid"]),
    responsiveRules: verified("<768px: stacked 358px image + 2-col 16px gap grid; >=768px: 578x420 image + 24px gap grid; >=1024px: horizontal row with 80px gap"),
  };
}
