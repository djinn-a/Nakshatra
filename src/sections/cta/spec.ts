// Single responsibility: F5 SectionSpec resolver for CTA Get Started Banner section.
import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../shared/spec-helpers";
import type { CtaConfig } from "./schema";

export function resolveCtaSpec(ctx: SpecResolveContext<CtaConfig>): SectionSpec {
  return {
    layout: verified("Rounded 32px full-width banner shell (lg:h-[600px]) with left copy/CTA and right phone mockup + 3 staggered floating pill badges + floating feature card"),
    containerWidth: verified("Max 1320px section banner inside 16px->24px->60px padded outer wrapper"),
    heightPolicy: verified("Intrinsic height <1024px; fixed 600px banner height on lg+"),
    alignment: verified("Left-aligned copy column; centered mobile / right-aligned desktop mockup stage"),
    spacing: verified("32px->48px->32px vertical outer padding; 24px->36px->48px->60px inner banner padding"),
    typography: verified("Plus Jakarta Sans 700 (H2 20px->40px, Card Title 16px->20px) + Poppins 400/600 (Eyebrow, Body 14px->20px, Badges, CTA)"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("32px banner radius; 32px glass badge pills; 16px->24px glass feature card; leaf 24px slingshot CTA"),
    effects: verified("Staggered continuous float animations (4s, 3.4s@0.6s, 4.5s@1.2s, 5s card), hover lift/scale micro-interactions, 1.45s slingshot droplet CTA, prefers-reduced-motion guard"),
    media: { aspectRatio: verified("360x639 desktop / 283x503 mobile mockup + 144x96 card thumb + responsive bg layers"), placement: verified("right-mockup-stage"), assetStatus: "ok" },
    elementHierarchy: verified(["banner-bg-layers", "cta-eyebrow", "cta-heading", "cta-description", "slingshot-cta", "phone-mockup", "floating-badges", "floating-feature-card"]),
    responsiveRules: verified("<640px: vertical card (160px) with diagonal arrow link; >=640px: horizontal card; >=768px: desktop headline/copy swap; >=1024px: row layout, 600px shell, desktop bg & 360px mockup"),
  };
}
