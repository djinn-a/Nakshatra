// Single responsibility: CTA section registry definition.
import { defineSection } from "@/lib/registry";
import { CTA_FIELDS } from "./fields";
import { CTA_DEFAULT_CONFIG, ctaConfigSchema } from "./schema";
import { resolveCtaSpec } from "./spec";

export const ctaSection = defineSection({
  id: "cta",
  name: "CTA",
  category: "cta",
  description: "High-conversion rounded CTA banner with phone mockup, staggered floating glass pill badges, floating feature card, and slingshot droplet CTA.",
  variants: [
    {
      id: "get-started-banner",
      label: "Get Started Banner",
      layoutSummary: "Rounded 32px banner with responsive bg layers, phone mockup, 3 floating badges, floating feature card & slingshot CTA",
    },
    {
      id: "product-get-started",
      label: "Product Get Started",
      layoutSummary: "Rounded 24px/32px dual art-directed bg CTA banner with eyebrow rule, Jakarta heading & hero-white slingshot CTA",
    },
    {
      id: "expert-glass-banner",
      label: "Expert Glass Banner",
      layoutSummary: "Rounded full-bleed dark CTA banner with dual responsive backdrops & frosted-glass expert portrait card",
    },
    { id: "careers-bento-cta", label: "Careers Bento CTA", layoutSummary: "Split serif/sans header with neumorphic pill CTA above an asymmetric 1-large / 2-small photo bento grid" },
  ],
  fields: CTA_FIELDS,
  configSchema: ctaConfigSchema,
  defaultConfig: CTA_DEFAULT_CONFIG,
  resolveSpec: resolveCtaSpec,
});
