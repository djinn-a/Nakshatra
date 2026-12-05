import { defineSection } from "@/lib/registry";
import { SITE_MAP_FIELDS } from "./fields";
import { SITE_MAP_DEFAULT_CONFIG, siteMapConfigSchema } from "./schema";
import { resolveSiteMapSpec } from "./spec";

export const siteMapSection = defineSection({
  id: "site-map",
  name: "Site Map",
  category: "site-map",
  description: "Scroll-driven architectural master site map with golden scan-line sweep and shimmering orbital feature pills.",
  variants: [
    {
      id: "orbital-expand",
      label: "Orbital Expand",
      layoutSummary: "4-phase scroll-driven master site map with golden scan-line & shimmering radial pills",
    },
  ],
  fields: SITE_MAP_FIELDS,
  configSchema: siteMapConfigSchema,
  defaultConfig: SITE_MAP_DEFAULT_CONFIG,
  resolveSpec: resolveSiteMapSpec,
});
