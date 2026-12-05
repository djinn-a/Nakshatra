import type { ComponentType } from "react";
import type { SectionRendererProps } from "@/types";
import type { WhyChooseUsConfig } from "./schema";
import { AngledBenefitCardsWhyChooseUs } from "./variants/angled-benefit-cards";
import { ArchBenefitCardsWhyChooseUs } from "./variants/arch-benefit-cards";
import { ExpandableRecognitionCardsWhyUs } from "./variants/expandable-recognition-cards";
import { GranuleWhyUs } from "./variants/granule-why-us";
import { NumberedWatermarkCardsWhyChooseUs } from "./variants/numbered-watermark-cards";
import { WatermarkCircleGridWhyChooseUs } from "./variants/watermark-circle-grid";

const WHY_CHOOSE_US_VARIANTS: Record<string, ComponentType<SectionRendererProps<WhyChooseUsConfig>>> = {
  "numbered-watermark-cards": NumberedWatermarkCardsWhyChooseUs,
  "angled-benefit-cards": AngledBenefitCardsWhyChooseUs,
  "arch-benefit-cards": ArchBenefitCardsWhyChooseUs,
  "granule-why-us": GranuleWhyUs,
  "expandable-recognition-cards": ExpandableRecognitionCardsWhyUs,
  "watermark-circle-grid": WatermarkCircleGridWhyChooseUs,
};

export function WhyChooseUsView(props: SectionRendererProps<WhyChooseUsConfig>) {
  const Variant = WHY_CHOOSE_US_VARIANTS[props.variantId] ?? NumberedWatermarkCardsWhyChooseUs;
  return <Variant {...props} />;
}
