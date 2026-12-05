import { defineSection } from "@/lib/registry";
import { WHY_CHOOSE_US_FIELDS } from "./fields";
import { WHY_CHOOSE_US_DEFAULT_CONFIG, whyChooseUsConfigSchema } from "./schema";
import { resolveWhyChooseUsSpec } from "./spec";

export const whyChooseUsSection = defineSection({
  id: "why-choose-us",
  name: "Why Choose Us",
  category: "why-choose-us",
  description: "2x2 numbered watermark media cards with 4-stop horizontal scrim, centered eyebrow header, and responsive 4-tier layout.",
  variants: [
    {
      id: "numbered-watermark-cards",
      label: "Numbered Watermark Cards",
      layoutSummary: "Centered eyebrow/heading header + 1-col->2-col image cards with oversized 01-04 watermark & right-offset copy",
    },
    {
      id: "angled-benefit-cards",
      label: "Angled Benefit Cards",
      layoutSummary: "Mobile 2-card scroll-snap carousel transforming into 2-col/4-col rotated navy/blue backing cards with numbered circles",
    },
    {
      id: "arch-benefit-cards",
      label: "Arch Benefit Cards",
      layoutSummary: "Alternating circular arch-bottom/arch-top cards in a 2-up mobile snap carousel expanding to 2-col tablet & 4-col desktop",
    },
    {
      id: "granule-why-us",
      label: "Granule Shadow Numerals",
      layoutSummary: "Floating 01-04 numerals with radial SVG floor shadows in a 2-up mobile snap carousel expanding to 2-col tablet & 4-col desktop",
    },
    {
      id: "expandable-recognition-cards",
      label: "Expandable Recognition Cards",
      layoutSummary: "Left-to-center responsive header + mobile snap carousel expanding to 3-col cards with click-to-expand clamped titles",
    },
    {
      id: "watermark-circle-grid",
      label: "Watermark Circle Grid",
      layoutSummary: "Full-width tinted band with 2-col->3-col (758px) benefit cards and oversized bottom-right circular Lucide icon watermarks",
    },
  ],
  fields: WHY_CHOOSE_US_FIELDS,
  configSchema: whyChooseUsConfigSchema,
  defaultConfig: WHY_CHOOSE_US_DEFAULT_CONFIG,
  resolveSpec: resolveWhyChooseUsSpec,
});
