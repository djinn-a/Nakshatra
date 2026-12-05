import type { ComponentType } from "react";
import type { SectionRendererProps } from "@/types";
import type { IndustriesConfig } from "./schema";
import { IndustryCardsGrid } from "./variants/industry-cards-grid";
import { MarqueeCardsIndustries } from "./variants/marquee-cards";
import { TallSectorCardsIndustries } from "./variants/tall-sector-cards";
import { VerticalStripAccordionIndustries } from "./variants/vertical-strip-accordion";

const INDUSTRIES_VARIANTS: Record<string, ComponentType<SectionRendererProps<IndustriesConfig>>> = {
  "marquee-cards": MarqueeCardsIndustries,
  "industry-cards-grid": IndustryCardsGrid,
  "vertical-strip-accordion": VerticalStripAccordionIndustries,
  "tall-sector-cards": TallSectorCardsIndustries,
};

export function IndustriesView(props: SectionRendererProps<IndustriesConfig>) {
  const Variant = INDUSTRIES_VARIANTS[props.variantId] ?? MarqueeCardsIndustries;
  return <Variant {...props} />;
}
