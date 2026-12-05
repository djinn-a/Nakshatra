// Single responsibility: Thin variant router for Products section.
import type { ComponentType } from "react";
import type { SectionRendererProps } from "@/types";
import type { ProductsConfig } from "./schema";
import { GranuleGridProducts } from "./variants/granule-grid";
import { PipeGridProducts } from "./variants/pipe-grid";
import { ProductRangeSection } from "./variants/product-range";

const PRODUCTS_VARIANTS: Record<string, ComponentType<SectionRendererProps<ProductsConfig>>> = {
  "product-range": ProductRangeSection,
  "pipe-grid": PipeGridProducts,
  "granule-grid": GranuleGridProducts,
};

export function ProductsView(props: SectionRendererProps<ProductsConfig>) {
  const Variant = PRODUCTS_VARIANTS[props.variantId] ?? ProductRangeSection;
  return <Variant {...props} />;
}
