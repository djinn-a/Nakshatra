import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../shared/spec-helpers";
import type { ContactConfig } from "./schema";
import { resolveInquiryProcessSpec } from "./variants/inquiry-process-split/constants/inquiry-spec";
import { resolveSplitPebbleSpec } from "./variants/split-pebble-form/constants/split-pebble-spec";
import { resolveStandaloneFormSpec } from "./variants/standalone-form/constants/standalone-form-spec";
import { resolveVisitCardsSpec } from "./variants/visit-cards/constants/visit-cards-spec";

export function resolveContactSpec(ctx: SpecResolveContext<ContactConfig>): SectionSpec {
  if (ctx.variantId === "split-pebble-form") return resolveSplitPebbleSpec(ctx);
  if (ctx.variantId === "inquiry-process-split") return resolveInquiryProcessSpec(ctx);
  if (ctx.variantId === "standalone-form") return resolveStandaloneFormSpec(ctx);
  if (ctx.variantId === "visit-cards") return resolveVisitCardsSpec(ctx);
  return {
    layout: verified("Sticky 100svh stage over 280svh/330svh scroll track: rounded trapezoid SVG cutout morphs to 100vw x 100svh revealing split left editorial call CTA and right frosted-glass contact form"),
    containerWidth: verified("Full-bleed 100vw expanding stage with max-w-[1440px] inner overlay padding px-4 sm:px-10 lg:px-[60px]"),
    heightPolicy: verified("330svh scroll track on desktop (200svh mobile) with 100svh sticky stage; 100svh expanded full-bleed snapshot in static preview"),
    alignment: verified("Stacked mobile layout; desktop lg:flex-row justify-between with left Playfair heading/phone CTA and right 460px frosted-glass form card"),
    spacing: verified("gap-3.5 sm:gap-3 lg:gap-8 between editorial CTA column and frosted-glass form card"),
    typography: verified("Playfair Display heading (text-xl -> 56px) and form title paired with DM Sans subtitle, inputs, and luxury intent dropdown"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("Translucent 20px backdrop-blur frosted glass card with hairline highlight border and 3D multi-shadow gold CTA button"),
    effects: verified("Pure CSS view-timeline (--ns-video-contact) trapezoid SVG path morph, image scale(1.12 -> 1) zoom-out, and overlay translateY reveal"),
    media: {
      aspectRatio: verified("Fluid rounded trapezoid expanding to 100vw x 100svh full-bleed landscape backdrop image"),
      placement: verified("full-bleed-expanding-backdrop"),
      assetStatus: ctx.config.backdropImageUrl ? "ok" : "missing",
    },
    elementHierarchy: verified(["aperture-track", "sticky-stage", "backdrop-image", "svg-trapezoid-cutout", "editorial-call-cta", "frosted-contact-form", "luxury-intent-dropdown", "gold-3d-submit"]),
    responsiveRules: verified("Desktop (>=1024px) 330svh split overlay; Mobile (<640px) 200svh vertical trapezoid morph + stacked form; Static Preview 100svh expanded state"),
  };
}
