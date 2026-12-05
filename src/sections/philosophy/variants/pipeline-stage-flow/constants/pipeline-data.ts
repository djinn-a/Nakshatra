// Single responsibility: Default Salesforce Pipeline Stage Flow data with safe config fallback.
import { PHILOSOPHY_DEFAULT_CONFIG, type PhilosophyConfig } from "../../../schema";

export interface PipelineStageItem {
  id: string;
  numberStr: string;
  title: string;
  footerText: string;
  dots: ("active" | "muted")[];
}

export interface PipelineFlowData {
  eyebrow: string;
  title: string;
  description: string;
  flowHeaderLeft: string;
  flowHeaderRight: string;
  footerLeft: string;
  footerRight: string;
  cards: PipelineStageItem[];
}

const DEFAULT_STAGES: PipelineStageItem[] = [
  { id: "stage-1", numberStr: "STAGE 01", title: "NEW", footerText: "2 Deals", dots: ["active", "muted"] },
  { id: "stage-2", numberStr: "STAGE 02", title: "QUALIFIED", footerText: "3 Deals", dots: ["active", "active", "muted"] },
  { id: "stage-3", numberStr: "STAGE 03", title: "PROPOSAL", footerText: "In Review", dots: ["active", "active"] },
  { id: "stage-4", numberStr: "STAGE 04", title: "NEGOTIATION", footerText: "Final Terms", dots: ["active"] },
  { id: "stage-5", numberStr: "STAGE 05", title: "CLOSED", footerText: "Secured", dots: ["active"] },
];

export function resolvePipelineFlowData(config: PhilosophyConfig): PipelineFlowData {
  const cfg = { ...PHILOSOPHY_DEFAULT_CONFIG, ...config };
  const isDefault = cfg.heading === PHILOSOPHY_DEFAULT_CONFIG.heading;
  return {
    eyebrow: isDefault ? "PIPELINE" : cfg.badgeLabel,
    title: isDefault ? "See what is moving and what needs attention." : cfg.heading,
    description:
      cfg.description ||
      "A pipeline gives your team a clear view of active opportunities. It shows where deals stand, what is progressing and where action may be needed.",
    flowHeaderLeft: "ACTIVE PIPELINE STAGES",
    flowHeaderRight: "STAGE PROGRESSION",
    footerLeft: "Active opportunity marker moving forward",
    footerRight: "Transparent Pipeline Visibility",
    cards: DEFAULT_STAGES,
  };
}
