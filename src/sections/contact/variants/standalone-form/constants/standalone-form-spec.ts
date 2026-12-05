// Single responsibility: Verified SectionSpec resolver for Standalone Contact Form variant.
import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { ContactConfig } from "../../../schema";

export function resolveStandaloneFormSpec(ctx: SpecResolveContext<ContactConfig>): SectionSpec {
  return {
    layout: verified("Centered max-w-4xl rounded-24 form card over vertically masked decorative background with -mt-px hero seam seal"),
    containerWidth: verified("Outer max-w-7xl wrapper with centered max-w-4xl (896px) elevated card"),
    heightPolicy: verified("Intrinsic height: pt-32 pb-64 mobile -> pt-60 pb-80 md+"),
    alignment: verified("Left-aligned heading & fields inside centered card with centered Slingshot CTA submit button"),
    spacing: verified("Card padding p-20 sm:p-32 md:p-40; form stack & 2x2 grid gap-16 lg:gap-24"),
    typography: verified("Plus Jakarta Sans 700 heading (20px -> 32px) & labels (16px) + Poppins 400 inputs (16px) & 600 CTA"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("1px solid border-stroke on 24px card & 12px inputs; 24px diagonal leaf corners on CTA button"),
    effects: verified("CSS vertical mask-image + 160px top/bottom gradient fades + 1.45s Slingshot keyframe & SMIL droplet morph CTA"),
    media: { aspectRatio: verified("1440:772 desktop SVG / 390:1109 mobile WebP background"), placement: verified("masked-backdrop"), assetStatus: "ok" },
    elementHierarchy: verified(["masked-backdrop", "top-bottom-fades", "form-card", "fields-2x2-grid", "message-textarea", "captcha-widget", "slingshot-cta"]),
    responsiveRules: verified("<768px: mobile WebP backdrop + 1-col fields + 32px CTA icon; >=768px: desktop SVG backdrop + 2-col grid + 36px CTA icon; >=1024px: 32px heading + 24px gaps"),
  };
}

