import { defineSection } from "@/lib/registry";
import { FOOTER_FIELDS } from "./fields";
import { FOOTER_DEFAULT_CONFIG, footerConfigSchema } from "./schema";
import { resolveFooterSpec } from "./spec";

export const footerSection = defineSection({
  id: "footer",
  name: "Footer",
  category: "footer",
  description: "Theme-native frosted glassmorphic footer over a full-bleed photographic backdrop with unified 3-tier responsive layout and newsletter form.",
  variants: [
    {
      id: "glassmorphic-backdrop",
      label: "Glassmorphic Backdrop",
      layoutSummary: "Full-bleed backdrop + Light/Dark frosted glass card with single-DOM 3-tier grid, dashed hours, inline SVG icons & newsletter form",
    },
    {
      id: "floating-card-media-footer",
      label: "Floating Card Media Footer",
      layoutSummary: "Full-bleed backdrop + floating card with 2/4-col nav, local SVG socials, interactive newsletter & dark media feature showcase band",
    },
    { id: "rounded-cta-watermark-footer", label: "Rounded CTA Watermark Footer", layoutSummary: "Rounded-top accent footer with giant serif/sans CTA, 3-col links, inline SVG watermark & back-to-top bar" },
    { id: "canopy-silhouette-footer", label: "Canopy Silhouette Footer", layoutSummary: "Inline SVG forest canopy silhouette over theme-adaptive multi-column footer with brand socials, links, contact & legal bar" },
  ],
  fields: FOOTER_FIELDS,
  configSchema: footerConfigSchema,
  defaultConfig: FOOTER_DEFAULT_CONFIG,
  resolveSpec: resolveFooterSpec,
});
