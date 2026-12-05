import type { ComponentType } from "react";
import type { SectionRendererProps } from "@/types";
import type { CtaConfig } from "./schema";
import { CareersBentoCta } from "./variants/careers-bento-cta";
import { ExpertGlassBannerCta } from "./variants/expert-glass-banner";
import { GetStartedBannerCta } from "./variants/get-started-banner";
import { ProductGetStartedCta } from "./variants/product-get-started";

const CTA_VARIANTS: Record<string, ComponentType<SectionRendererProps<CtaConfig>>> = {
  "get-started-banner": GetStartedBannerCta,
  "product-get-started": ProductGetStartedCta,
  "expert-glass-banner": ExpertGlassBannerCta,
  "careers-bento-cta": CareersBentoCta,
};

export function CtaView(props: SectionRendererProps<CtaConfig>) {
  const Variant = CTA_VARIANTS[props.variantId] ?? GetStartedBannerCta;
  return <Variant {...props} />;
}
