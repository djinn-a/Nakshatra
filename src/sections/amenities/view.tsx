import type { ComponentType } from "react";
import type { SectionRendererProps } from "@/types";
import type { AmenitiesConfig } from "./schema";
import { SpineAccordionAmenities } from "./variants/spine-accordion";
import { TabbedAccordionAmenities } from "./variants/tabbed-accordion";

const AMENITIES_VARIANTS: Record<string, ComponentType<SectionRendererProps<AmenitiesConfig>>> = {
  "spine-accordion": SpineAccordionAmenities,
  "tabbed-accordion": TabbedAccordionAmenities,
};

export function AmenitiesView(props: SectionRendererProps<AmenitiesConfig>) {
  const Variant = AMENITIES_VARIANTS[props.variantId] ?? SpineAccordionAmenities;
  return <Variant {...props} />;
}
