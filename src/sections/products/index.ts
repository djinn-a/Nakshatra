// Single responsibility: Products section registry definition.
import { defineSection } from "@/lib/registry";
import { PRODUCTS_FIELDS } from "./fields";
import { PRODUCTS_DEFAULT_CONFIG, productsConfigSchema } from "./schema";
import { resolveProductsSpec } from "./spec";

export const productsSection = defineSection({
  id: "products",
  name: "Products",
  category: "products",
  description: "Responsive product catalog grid on desktop with horizontal snap-scroll carousel and prev/next navigation on mobile & tablet.",
  variants: [
    {
      id: "product-range",
      label: "Product Range",
      layoutSummary: "Centered eyebrow header + desktop 2->3 col stretched-link product cards & mobile snap-carousel",
    },
    {
      id: "pipe-grid",
      label: "Pipe Grid",
      layoutSummary: "Centered eyebrow header + 2-col/3-col interactive pipe cards on lg+/xl+ with <1024px snap-scroll carousel and prev/next controls",
    },
    {
      id: "granule-grid",
      label: "Granule Grid",
      layoutSummary: "Elevated overlapping-image polymer cards in 2-col/3-col desktop grid with <1024px snap carousel & prev/next controls",
    },
  ],
  fields: PRODUCTS_FIELDS,
  configSchema: productsConfigSchema,
  defaultConfig: PRODUCTS_DEFAULT_CONFIG,
  resolveSpec: resolveProductsSpec,
});
