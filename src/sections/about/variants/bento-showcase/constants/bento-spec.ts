// Single responsibility: Verified F5 SectionSpec resolver for about:bento-showcase.

import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { AboutConfig } from "../../../schema";

export function resolveBentoShowcaseSpec(ctx: SpecResolveContext<AboutConfig>): SectionSpec {
  return {
    layout: verified("12-column responsive Bento Grid (md:grid-cols-12) collapsing to asymmetric 2-column Bento on mobile (<768px)"),
    containerWidth: verified("max-w-[1320px] centered container with px-4 md:px-6 horizontal padding"),
    heightPolicy: verified("Intrinsic auto-height grid rows; 2-row spanning portrait column on mobile and desktop"),
    alignment: verified("Centered header & CTA on mobile; left-aligned split header & portrait-overlaid CTA on tablet/desktop"),
    spacing: verified("py-8 md:py-[60px] section padding; gap-4 lg:gap-6 Bento cell gutters"),
    typography: verified("Responsive eyebrow (10px/16px), heading (24px->30px->48px bold), supporting copy (16px/18px), and card stats"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("rounded-2xl lg:rounded-3xl Bento cards with theme-adaptive 1px border & asymmetric rounded-tl-3xl rounded-br-3xl CTA"),
    effects: verified("CSS keyframes + SVG SMIL morphing droplet-tail Slingshot CTA launch animation with prefers-reduced-motion guard"),
    media: {
      aspectRatio: verified("Wide banner 358/257 mobile -> 900/256 desktop; tall 2-row portrait; scrim-backed expertise card"),
      placement: verified("asymmetric-12-col-bento-grid"),
      assetStatus: "ok",
    },
    elementHierarchy: verified(["section-eyebrow", "about-heading", "supporting-copy", "wide-banner", "expertise-card", "strength-card", "portrait-with-slingshot-cta"]),
    responsiveRules: verified("Mobile (<768px) 2-col 6-row stack with centered CTA; Tablet (768-1023px) & Desktop (>=1024px) 12-col 3-row Bento with portrait-overlaid CTA"),
  };
}
