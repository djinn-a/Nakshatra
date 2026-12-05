import { defineSection } from "@/lib/registry";
import { FAQ_FIELDS } from "./fields";
import { FAQ_DEFAULT_CONFIG, faqConfigSchema } from "./schema";
import { resolveFaqSpec } from "./spec";

export const faqSection = defineSection({
  id: "faq",
  name: "FAQ",
  category: "faq",
  description: "Structured question and answer block with pure-CSS botanical editorial accordion.",
  variants: [
    { id: "botanical-editorial", label: "Botanical Editorial", layoutSummary: "2-column sticky editorial header + pure-CSS :has() botanical accordion" },
    { id: "split-card-accordion", label: "Split Card Accordion", layoutSummary: "2-column split header with slingshot CTA + multi-open CSS grid-template-rows card accordion" },
  ],
  fields: FAQ_FIELDS,
  configSchema: faqConfigSchema,
  defaultConfig: FAQ_DEFAULT_CONFIG,
  resolveSpec: resolveFaqSpec,
});
