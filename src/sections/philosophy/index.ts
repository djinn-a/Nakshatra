import { defineSection } from "@/lib/registry";
import { PHILOSOPHY_FIELDS } from "./fields";
import { PHILOSOPHY_DEFAULT_CONFIG, philosophyConfigSchema } from "./schema";
import { resolvePhilosophySpec } from "./spec";
import { PHILOSOPHY_VARIANTS_META } from "./variants-meta";

export const philosophySection = defineSection({
  id: "philosophy",
  name: "Philosophy",
  category: "philosophy",
  description: "Scroll-choreographed editorial philosophy showcases and structured process, pipeline, and assurance frameworks.",
  variants: PHILOSOPHY_VARIANTS_META,
  fields: PHILOSOPHY_FIELDS,
  configSchema: philosophyConfigSchema,
  defaultConfig: PHILOSOPHY_DEFAULT_CONFIG,
  resolveSpec: resolvePhilosophySpec,
});
