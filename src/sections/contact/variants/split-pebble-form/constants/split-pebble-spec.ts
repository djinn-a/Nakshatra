// Single responsibility: Verified SectionSpec resolver for Split Pebble Contact variant.
import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { ContactConfig } from "../../../schema";

export function resolveSplitPebbleSpec(ctx: SpecResolveContext<ContactConfig>): SectionSpec {
  return {
    layout: verified("Split-row contact form paired with coordinate-locked wave/pebble info card over webform.webp (md+) and dual-sliced mobileform.webp (<md)"),
    containerWidth: verified("Full-bleed 100% wrapper with left desktop gutter max(48px, (100vw - 1320px)/2) and 1440x772 right-anchored wave frame"),
    heightPolicy: verified("Intrinsic mobile stack; md min-h 672px -> lg min-h 676px -> xl min-h 772px matching native wave backdrop"),
    alignment: verified("Left-aligned 2x2 form column with start-aligned Slingshot CTA; right-side info card coordinate-locked inside white pebble"),
    spacing: verified("Mobile pt-48 px-16/24 pb-24; desktop py-64/80 with 16px->24px form stack & grid gaps"),
    typography: verified("Plus Jakarta Sans 700 heading (20px->32px) & labels (16px) + Poppins 400 inputs/body & 600 CTA"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("1px solid border on 12px inputs & CAPTCHA box; 24px diagonal leaf corners on CTA button; circular #004AAD social pills"),
    effects: verified("Coordinate-locked WebP wave/pebble backdrop + 1.45s Slingshot keyframe & SMIL liquid droplet morph CTA"),
    media: { aspectRatio: verified("1440:772 desktop WebP / 390:1109 mobile dual-slice WebP"), placement: verified("coordinate-locked-wave-backdrop"), assetStatus: "ok" },
    elementHierarchy: verified(["wave-decorations", "split-form-column", "fields-2x2-grid", "message-textarea", "captcha-widget", "slingshot-cta", "pebble-info-card"]),
    responsiveRules: verified("<768px: top 186px wave slice + 1-col form + 390/397 bottom pebble; >=768px: split row + 2-col grid + right-aligned webform.webp (1260->1440px)"),
  };
}
