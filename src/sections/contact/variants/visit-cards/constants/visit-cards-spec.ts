// Single responsibility: Verified SectionSpec resolver for Visit & Direct Contact Cards variant.
import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { ContactConfig } from "../../../schema";

export function resolveVisitCardsSpec(ctx: SpecResolveContext<ContactConfig>): SectionSpec {
  return {
    layout: verified("Centered section heading, India facility map (max-w-3xl), and 1->2->3-column grid of elevated direct contact cards"),
    containerWidth: verified("max-w-7xl (1280px) outer container; max-w-4xl heading; max-w-3xl map"),
    heightPolicy: verified("Intrinsic height: pt-32 pb-64 mobile -> pb-90 md+"),
    alignment: verified("Centered vertical stack (items-center) with left-aligned card content"),
    spacing: verified("Section stack gap-28 md:gap-36; card grid gap-24; card padding p-24 md:p-32"),
    typography: verified("Plus Jakarta Sans 700 H2 (24px -> 48px) & 600 H3 (20px -> 24px) + Poppins 400 body (14px -> 18px)"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("24px card border-radius with shadow-md elevation and decorative corner watermark"),
    effects: verified("Card -2px hover lift (hover:-translate-y-0.5) + link color & underline-offset-4 transitions"),
    media: { aspectRatio: verified("700:640 India facility map + 208:192 corner watermark"), placement: verified("inline-centered-and-card-corner"), assetStatus: "ok" },
    elementHierarchy: verified(["visit-heading", "india-facility-map", "visit-cards-grid", "visit-contact-card"]),
    responsiveRules: verified("<640px: 1-col cards, 24px H2, 160px corner decor; >=640px: 2-col cards; >=768px: 48px H2, 32px card padding, 200px decor; >=1024px: 3-col cards"),
  };
}

