import { defineSection } from "@/lib/registry";
import { LIFESTYLE_FIELDS } from "./fields";
import { LIFESTYLE_DEFAULT_CONFIG, lifestyleConfigSchema } from "./schema";
import { resolveLifestyleSpec } from "./spec";

export const lifestyleSection = defineSection({
  id: "lifestyle",
  name: "Lifestyle",
  category: "lifestyle",
  description: "Editorial lifestyle sections pairing sticky manifestos, numbered differentiators, and 3D stacked scroll card decks.",
  variants: [
    {
      id: "sticky-editorial",
      label: "Sticky Editorial",
      layoutSummary: "12-col sticky left-column header + 5-item numbered editorial list with hairline dividers",
    },
    {
      id: "harmony-deck",
      label: "Harmony Deck",
      layoutSummary: "rAF-driven 440svh 3D stacked image reel with alternating editorial copy rail & 225svh mobile tuck-and-reveal deck",
    },
    {
      id: "panoramic-curtain",
      label: "Panoramic Curtain",
      layoutSummary: "280svh sticky GPU curtain-wipe across 4 rows revealing a stitched panoramic photo with counter-translated white copy",
    },
  ],
  fields: LIFESTYLE_FIELDS,
  configSchema: lifestyleConfigSchema,
  defaultConfig: LIFESTYLE_DEFAULT_CONFIG,
  resolveSpec: resolveLifestyleSpec,
});
