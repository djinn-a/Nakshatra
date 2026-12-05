import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../shared/spec-helpers";
import type { FooterConfig } from "./schema";

export function resolveFooterSpec(ctx: SpecResolveContext<FooterConfig>): SectionSpec {
  return {
    layout: verified(
      "Sharp full-bleed photographic backdrop with frosted blur applied strictly to the theme-native glass card housing a single unified 3-tier responsive CSS Grid",
    ),
    containerWidth: verified("Full-bleed backdrop; frosted glass card max-w-[1280px] centered inside responsive gutter (16px / 24px / 80px)"),
    heightPolicy: verified("Intrinsic auto height on mobile & tablet; min-h-[575px] frosted card on desktop (>=1024px)"),
    alignment: verified("Left-aligned column stacks; right-aligned 512px newsletter row on desktop; centered copyright bar"),
    spacing: verified("40px desktop / 32px tablet / 24px mobile vertical rhythm; 67px column gap at >=1440px"),
    typography: verified("Plus Jakarta Sans column & newsletter headings + Poppins body links, dashed hours rows & copyright"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("Theme-adaptive 1px frosted border (20px mobile / 24px tablet+ radius), dashed bottom hours rows & full-width copyright divider"),
    effects: verified("18px frosted backdrop-filter blur, 200ms social icon hover lift, accessible focus-visible rings & live-region subscribe feedback"),
    media: {
      aspectRatio: verified("Full-bleed cover backdrop image behind frosted card"),
      placement: verified("full-bleed-background-scrim"),
      assetStatus: ctx.config.backdropImageUrl ? "ok" : "placeholder",
    },
    elementHierarchy: verified([
      "full-bleed-backdrop", "frosted-glass-card", "brand-wordmark-block", "social-icon-grid",
      "dashed-opening-hours", "quick-links-list", "contact-location-rows", "newsletter-subscribe-form", "copyright-bar",
    ]),
    responsiveRules: verified(
      "Mobile (<768px) stacked glass card; Tablet (768-1279px) balanced 2-column grid + full-width subscribe; Desktop (>=1280px) 4-column asymmetric layout + right-aligned 512px subscribe",
    ),
  };
}
