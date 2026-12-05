import { defineSection } from "@/lib/registry";
import { APPLICATIONS_FIELDS } from "./fields";
import { APPLICATIONS_DEFAULT_CONFIG, applicationsConfigSchema } from "./schema";
import { resolveApplicationsSpec } from "./spec";
import { APPLICATIONS_VARIANTS_META } from "./variants-meta";

export const applicationsSection = defineSection({
  id: "applications",
  name: "Applications",
  category: "applications",
  description: "Centered product use-case header paired with a split showcase visual, capability grids, and 4-phase operational models.",
  variants: APPLICATIONS_VARIANTS_META,
  fields: APPLICATIONS_FIELDS,
  configSchema: applicationsConfigSchema,
  defaultConfig: APPLICATIONS_DEFAULT_CONFIG,
  resolveSpec: resolveApplicationsSpec,
});
