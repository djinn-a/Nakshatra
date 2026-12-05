import type { ComponentType } from "react";
import type { SectionRendererProps } from "@/types";
import type { PhilosophyConfig } from "./schema";
import { AssuranceLoopPhilosophy } from "./variants/assurance-loop";
import { CheckerboardStepsPhilosophy } from "./variants/checkerboard-steps";
import { ConfigurationCyclePhilosophy } from "./variants/configuration-cycle";
import { ConnectedProcessStepsPhilosophy } from "./variants/connected-process-steps";
import { CylinderDrumPhilosophy } from "./variants/cylinder-drum";
import { GradientProcessCardsPhilosophy } from "./variants/gradient-process-cards";
import { LouverPillarsPhilosophy } from "./variants/louver-pillars";
import { OverviewPipelinePhilosophy } from "./variants/overview-pipeline";
import { PillarsBladeAccordionPhilosophy } from "./variants/pillars-blade-accordion";
import { PostureStepsPhilosophy } from "./variants/posture-steps";
import { PrinciplesGridPhilosophy } from "./variants/principles-grid";

const PHILOSOPHY_VARIANTS: Record<string, ComponentType<SectionRendererProps<PhilosophyConfig>>> = {
  "cylinder-drum": CylinderDrumPhilosophy,
  "louver-pillars": LouverPillarsPhilosophy,
  "principles-grid": PrinciplesGridPhilosophy,
  "checkerboard-steps": CheckerboardStepsPhilosophy,
  "gradient-process-cards": GradientProcessCardsPhilosophy,
  "connected-process-steps": ConnectedProcessStepsPhilosophy,
  "overview-pipeline": OverviewPipelinePhilosophy,
  "posture-steps": PostureStepsPhilosophy,
  "configuration-cycle": ConfigurationCyclePhilosophy,
  "assurance-loop": AssuranceLoopPhilosophy,
  "pillars-blade-accordion": PillarsBladeAccordionPhilosophy,
};

export function PhilosophyView(props: SectionRendererProps<PhilosophyConfig>) {
  const Variant = PHILOSOPHY_VARIANTS[props.variantId] ?? CylinderDrumPhilosophy;
  return <Variant {...props} />;
}
