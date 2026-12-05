import { defineSection } from "@/lib/registry";
import { HERO_FIELDS } from "./fields";
import { HERO_DEFAULT_CONFIG, heroConfigSchema } from "./schema";
import { resolveHeroSpec } from "./spec";

export const heroSection = defineSection({
  id: "hero",
  name: "Hero",
  category: "hero",
  description: "100svh pure-CSS scroll-driven SVG Arch Portal Hero with dual-color Playfair Display typography and sunrise backdrop.",
  variants: [
    { id: "arch-portal", label: "Arch Portal", layoutSummary: "100svh oval SVG arch veil with dual-color clipped title" },
    { id: "enclave-glass", label: "Enclave Glass", layoutSummary: "100svh split frosted-glass SVG cutout hero with mobile gold-arch view" },
    { id: "cinematic-typewriter", label: "Cinematic Typewriter", layoutSummary: "100svh full-bleed Ken Burns image hero with 2-line stage-up Cormorant typewriter" },
    { id: "bento-expand", label: "Bento Expand", layoutSummary: "4-phase scroll-driven pill-to-fullscreen-to-5-card bento collage with rolling odometer results panel" },
    { id: "curved-split", label: "Curved Split", layoutSummary: "100svh theme-adaptive split hero with concave SVG curve cutout, slingshot droplet CTA, and 3-stat strip" },
    { id: "category-wave", label: "Category Wave", layoutSummary: "Full-bleed responsive hero with curved desktop wave veil, dual-placement Client Served badge, slingshot CTA, and 4-stat bar" },
    { id: "product-hero", label: "Product Hero", layoutSummary: "Split full-viewport product hero with breadcrumb, slingshot droplet CTA, product visual, and floating trust cards" },
    { id: "tarpaulin-product-hero", label: "Tarpaulin Product Hero", layoutSummary: "Sloped full-bleed SVG hero with mobile reverse stack, adaptive contrast breadcrumb, product showcase & slingshot CTA" },
    { id: "granule-product-hero", label: "Granule Product Hero", layoutSummary: "Full-width top product banner above split breadcrumb/title/slingshot CTA & 2x2 textured stats card" },
    { id: "blog-hero", label: "Blog Hero", layoutSummary: "Curved full-bleed banner with 40% scrim, centered 2-line heading, and live pill search bar synced with BlogInsights" },
    { id: "contact-wave-hero", label: "Contact Wave Hero", layoutSummary: "Full-bleed responsive contact hero with centered eyebrow/heading/copy and theme-adaptive bottom concave SVG wave" },
    { id: "glass-overlay-hero", label: "Glass Overlay Hero", layoutSummary: "Centered eyebrow & split display H1 above full-bleed rounded media with responsive bottom frosted-glass dual-CTA card" },
    { id: "about-glass-hero", label: "About Glass Hero", layoutSummary: "Rounded full-bleed banner with bottom-left frosted glass overlay card and dual-arrow animated CTA button" },
    { id: "split-contact-hero", label: "Split Contact Hero", layoutSummary: "Asymmetric 42%/55% contact hero with Mulish eyebrow/H1/subtitle stack and rounded-32px office photo card" },
    { id: "solutions-split-hero", label: "Solutions Split Hero", layoutSummary: "50/50 split solutions hero with responsive Mulish eyebrow/H1, 1.5s dual-arrow hover CTA, and rounded shadow-2xl photo" },
    { id: "cyber-quote-hero", label: "Cyber Quote Hero", layoutSummary: "Breadcrumb trail, left-aligned Mulish eyebrow/H1 + dual-arrow CTA above full-bleed rounded banner & mobile-only frosted quote overlay" },
    { id: "industry-split-hero", label: "Industry Split Hero", layoutSummary: "50/45 split industry hero with uppercase eyebrow, bold display H2, animated dual-arrow CTA, and rounded 600/484 media frame" },
    { id: "collage-split-hero", label: "Collage Split Hero", layoutSummary: "Breadcrumb trail + 50/45 split hero with 1.5s dual-arrow hover CTA & single or overlapping dual-photo collage stage" },
    { id: "notched-editorial-hero", label: "Notched Editorial Hero", layoutSummary: "Rounded full-bleed photo frame with theme-adaptive top-left concave notch and dual-line serif/sans display title" },
  ],
  fields: HERO_FIELDS,
  configSchema: heroConfigSchema,
  defaultConfig: HERO_DEFAULT_CONFIG,
  resolveSpec: resolveHeroSpec,
});
