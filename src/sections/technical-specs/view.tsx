import type { ComponentType } from "react";
import type { SectionRendererProps } from "@/types";
import type { TechnicalSpecsConfig } from "./schema";
import { AccessFlowchartTechnicalSpecs } from "./variants/access-flowchart";
import { DiagramShowcaseTechnicalSpecs } from "./variants/diagram-showcase";
import { StackedLayersTechnicalSpecs } from "./variants/stacked-layers";

const TECHNICAL_SPECS_VARIANTS: Record<string, ComponentType<SectionRendererProps<TechnicalSpecsConfig>>> = {
  "diagram-showcase": DiagramShowcaseTechnicalSpecs,
  "access-flowchart": AccessFlowchartTechnicalSpecs,
  "stacked-layers": StackedLayersTechnicalSpecs,
};

export function TechnicalSpecsView(props: SectionRendererProps<TechnicalSpecsConfig>) {
  const Variant = TECHNICAL_SPECS_VARIANTS[props.variantId] ?? DiagramShowcaseTechnicalSpecs;
  return <Variant {...props} />;
}
