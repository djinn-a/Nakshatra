import { defineSection } from "@/lib/registry";
import { TECHNICAL_SPECS_FIELDS } from "./fields";
import { TECHNICAL_SPECS_DEFAULT_CONFIG, technicalSpecsConfigSchema } from "./schema";
import { resolveTechnicalSpecsSpec } from "./spec";

export const technicalSpecsSection = defineSection({
  id: "technical-specs",
  name: "Technical Specs",
  category: "technical-specs",
  description: "Centered technical specifications header with responsive desktop/mobile diagram showcase or placeholder mode.",
  variants: [
    {
      id: "diagram-showcase",
      label: "Diagram Showcase",
      layoutSummary: "Centered eyebrow/heading/pre-line description + 528px desktop / fluid mobile technical diagram",
    },
    {
      id: "access-flowchart",
      label: "3-Tier Access Flowchart",
      layoutSummary: "Desktop-reversed split pairing a 3-tier vertical access flowchart (3 sources -> 70% hub -> outcome) with narrative copy",
    },
    {
      id: "stacked-layers",
      label: "Stacked Defense Layers",
      layoutSummary: "Left narrative column paired with right pale container holding 4 elevated stacked architecture layer cards",
    },
  ],
  fields: TECHNICAL_SPECS_FIELDS,
  configSchema: technicalSpecsConfigSchema,
  defaultConfig: TECHNICAL_SPECS_DEFAULT_CONFIG,
  resolveSpec: resolveTechnicalSpecsSpec,
});
