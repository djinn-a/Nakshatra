import type { ComponentType } from "react";
import type { SectionRendererProps } from "@/types";
import type { PricingConfig } from "./schema";
import { CurtainValuationPricing } from "./variants/curtain-valuation";

const PRICING_VARIANTS: Record<string, ComponentType<SectionRendererProps<PricingConfig>>> = {
  "curtain-valuation": CurtainValuationPricing,
};

export function PricingView(props: SectionRendererProps<PricingConfig>) {
  const Variant = PRICING_VARIANTS[props.variantId] ?? CurtainValuationPricing;
  return <Variant {...props} />;
}
