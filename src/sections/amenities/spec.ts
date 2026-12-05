import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../shared/spec-helpers";
import type { AmenitiesConfig } from "./schema";

export function resolveAmenitiesSpec(ctx: SpecResolveContext<AmenitiesConfig>): SectionSpec {
  const isTabbed = ctx.variantId === "tabbed-accordion";
  return {
    layout: verified(
      isTabbed
        ? "Centered header + WAI-ARIA sliding-pill category tabs + desktop horizontal flex accordion (5-7 cards) & zero-JS mobile CSS Grid stack"
        : "6-card Spine Accordion with desktop sticky scroll-stepped + click-to-jump stage and mobile vertical click-to-expand stack",
    ),
    containerWidth: verified(
      isTabbed ? "Desktop max-w-[1320px] with clamp(16px,3vw,40px) horizontal padding" : "Desktop max-w-[1480px] with clamp(32px,4.8vw,80px) gutter; Mobile max-w-[680px]",
    ),
    heightPolicy: verified(
      isTabbed ? "Intrinsic auto height across desktop (460px accordion row), tablet & mobile; zero scroll-hijacking" : "200svh desktop sticky track (100svh sticky viewport); auto height on mobile (<1024px) & 100svh static preview",
    ),
    alignment: verified(
      isTabbed ? "Centered header & pill tab bar; horizontal collapsed vertical strips + split expanded panel" : "Horizontal flex spines + 36%/64% editorial-to-photo open card on desktop; vertical bar-to-photo stack on mobile",
    ),
    spacing: verified(
      isTabbed ? "16px desktop / 8px tablet card gaps; 118px desktop / 74px tablet collapsed strips" : "48px–66px collapsed desktop spines; 52px mobile trigger bars with 16px expanded gap",
    ),
    typography: verified("Playfair Display section & card headings + DM Sans body, tab pills & vertical strip labels"),
    colors: verified(ctx.resolvedTokens),
    borders: verified(
      isTabbed ? "Theme-adaptive 1px borders with 24px collapsed / 18px expanded radius & inline useId() SVG ticket-notch clipPaths" : "30px asymmetric desktop / 24px mobile photo clip radius with seamless concave-fillet bottom-right index notch",
    ),
    effects: verified(
      isTabbed ? "280ms sliding pill, 500ms cubic-bezier(0.22,1,0.36,1) flex unfold, 120ms staggered crossfade, 360ms CSS Grid mobile expand & reduced-motion guard" : "1.22s cubic-bezier(0.22,1,0.36,1) physical flex unfold, 1.35s Ken Burns photo settle, staggered editorial reveal & 0fr->1fr mobile grid",
    ),
    media: {
      aspectRatio: verified(isTabbed ? "clamp(210px,42%,275px) x 412px desktop / 100% x 140px mobile" : "64% flex-width x clamp(450px,68svh,590px) desktop / clamp(285px,44svh,360px) mobile"),
      placement: verified(isTabbed ? "ticket-notched-right-desktop-bottom-mobile" : "right-panel-photo-with-concave-notch"),
      assetStatus: ctx.config.items.length > 0 ? "ok" : "placeholder",
    },
    elementHierarchy: verified(
      isTabbed ? ["tabbed-header", "sliding-pill-tabs", "desktop-horizontal-accordion", "ticket-notched-details-panel", "mobile-grid-accordion"] : ["6-card-spine-accordion", "vertical-spine-triggers", "staggered-editorial-column", "ken-burns-photo-frame", "concave-notch-cutout"],
    ),
    responsiveRules: verified(
      isTabbed ? "Desktop (>=1101px) 16px-gap flex row; Tablet (768–1100px) 8px-gap compact strips + stacked details; Mobile (<768px) CSS Grid 0fr->1fr" : "Desktop (>=1024px) 200svh sticky horizontal spine accordion; Mobile (<1024px) auto-height vertical click accordion",
    ),
  };
}
