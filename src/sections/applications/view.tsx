import type { ComponentType } from "react";
import type { SectionRendererProps } from "@/types";
import type { ApplicationsConfig } from "./schema";
import { BorderedServiceGridApplications } from "./variants/bordered-service-grid";
import { CheckerboardCapabilitiesApplications } from "./variants/checkerboard-capabilities";
import { CodedCapabilityGridApplications } from "./variants/coded-capability-grid";
import { CollageNumberedGridApplications } from "./variants/collage-numbered-grid";
import { OperationsPhasesApplications } from "./variants/operations-phases";
import { SplitNumberedGridApplications } from "./variants/split-numbered-grid";

const APPLICATIONS_VARIANTS: Record<string, ComponentType<SectionRendererProps<ApplicationsConfig>>> = {
  "split-numbered-grid": SplitNumberedGridApplications,
  "collage-numbered-grid": CollageNumberedGridApplications,
  "bordered-service-grid": BorderedServiceGridApplications,
  "checkerboard-capabilities": CheckerboardCapabilitiesApplications,
  "coded-capability-grid": CodedCapabilityGridApplications,
  "operations-phases": OperationsPhasesApplications,
};

export function ApplicationsView(props: SectionRendererProps<ApplicationsConfig>) {
  const Variant = APPLICATIONS_VARIANTS[props.variantId] ?? SplitNumberedGridApplications;
  return <Variant {...props} />;
}
