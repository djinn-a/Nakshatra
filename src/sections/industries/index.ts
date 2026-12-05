import { defineSection } from "@/lib/registry";
import { INDUSTRIES_FIELDS } from "./fields";
import { INDUSTRIES_DEFAULT_CONFIG, industriesConfigSchema } from "./schema";
import { resolveIndustriesSpec } from "./spec";

export const industriesSection = defineSection({
  id: "industries",
  name: "Industries",
  category: "industries",
  description: "Full-bleed infinite card marquee with left/right edge blur ovals, desktop hover-pause physics, and mobile snap-scroll with prev/next arrows.",
  variants: [
    {
      id: "marquee-cards",
      label: "Marquee Cards",
      layoutSummary: "Centered eyebrow header + desktop -50% infinite card marquee with lg+ 224px edge blur ovals & mobile snap-scroll controls",
    },
    {
      id: "industry-cards-grid",
      label: "Industry Cards Grid",
      layoutSummary: "Bold section header above a responsive 1/2/3-col grid of 6 frosted glass-gradient industry cards with Lucide icons & animated arrow CTAs",
    },
    { id: "vertical-strip-accordion", label: "Vertical Strip Accordion", layoutSummary: "Interactive 5-panel vertical-strip showcase expanding into a wavy-masked media & narrative card" },
    { id: "tall-sector-cards", label: "Tall Sector Cards", layoutSummary: "5-column tall portrait sector showcase with serif italic labels, responsive 2-col mobile grid & full dark support" },
  ],
  fields: INDUSTRIES_FIELDS,
  configSchema: industriesConfigSchema,
  defaultConfig: INDUSTRIES_DEFAULT_CONFIG,
  resolveSpec: resolveIndustriesSpec,
});
