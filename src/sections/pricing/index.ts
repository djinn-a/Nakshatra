import { defineSection } from "@/lib/registry";
import { PRICING_FIELDS } from "./fields";
import { PRICING_DEFAULT_CONFIG, pricingConfigSchema } from "./schema";
import { resolvePricingSpec } from "./spec";

export const pricingSection = defineSection({
  id: "pricing",
  name: "Pricing",
  category: "pricing",
  description: "High-impact valuation & project pricing sections with frosted glass surfaces and tactile CTAs.",
  variants: [
    {
      id: "curtain-valuation",
      label: "Curtain Valuation",
      layoutSummary: "Clipped fixed-curtain parallax hero with adaptive frosted-glass pricing card & 3D tactile CTA",
    },
  ],
  fields: PRICING_FIELDS,
  configSchema: pricingConfigSchema,
  defaultConfig: PRICING_DEFAULT_CONFIG,
  resolveSpec: resolvePricingSpec,
});
