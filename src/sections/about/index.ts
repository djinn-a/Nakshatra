import { defineSection } from "@/lib/registry";
import { ABOUT_FIELDS } from "./fields";
import { ABOUT_DEFAULT_CONFIG, aboutConfigSchema } from "./schema";
import { resolveAboutSpec } from "./spec";

export const aboutSection = defineSection({
  id: "about",
  name: "About",
  category: "about",
  description: "Editorial brand narrative sections with pure-CSS scroll choreography and cross-section motion bridges.",
  variants: [
    {
      id: "cards-reveal",
      label: "Cards Reveal",
      layoutSummary: "Unfurling pill + char-reveal manifesto + 2-wave 8-card push grid (emits card match-cut bridge)",
      motionBridge: { emits: ["card"] },
    },
    {
      id: "bento-showcase",
      label: "Bento Showcase",
      layoutSummary: "12-col responsive Bento grid with asymmetric media, stat cards & SMIL droplet Slingshot CTA",
    },
    {
      id: "about-product",
      label: "About Product",
      layoutSummary: "Centered flanking-line eyebrow & Jakarta heading above a responsive 2-col product image & narrative split",
    },
    {
      id: "delivery-stats-bento",
      label: "Delivery Stats Bento",
      layoutSummary: "Soft-pale rounded-32px split card pairing narrative copy with a 3-image bento collage and 3 overhanging floating stat pills",
    },
    {
      id: "split-narrative-media",
      label: "Split Narrative Media",
      layoutSummary: "Mobile text-first stack reversing at xl+ into a 5/12 rounded 600:484 photo left & 7/12 Mulish narrative column right",
    },
    { id: "perspective-split", label: "Perspective Split", layoutSummary: "Soft glass-gradient card pairing left eyebrow/heading/mobile-divider/copy with right rounded cover media (no CTA)" },
    { id: "group-stats-editorial", label: "Group Stats Editorial", layoutSummary: "Centered editorial manifesto with accent highlight above a 5-column hairline-divided KPI stat strip" },
  ],
  fields: ABOUT_FIELDS,
  configSchema: aboutConfigSchema,
  defaultConfig: ABOUT_DEFAULT_CONFIG,
  resolveSpec: resolveAboutSpec,
});
