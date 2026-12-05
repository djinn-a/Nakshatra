// Single responsibility: Default Salesforce Lead Qualification data with safe config fallback.
import { APPLICATIONS_DEFAULT_CONFIG, type ApplicationsConfig } from "../../../schema";

export interface QualificationStep {
  id: string;
  numberStr?: string;
  title: string;
  description: string;
  theme?: "white" | "accent";
}

export interface QualificationFlowData {
  variant: "left" | "right";
  eyebrow: string;
  title: string;
  description: string;
  highlightPrefix?: string;
  highlightText: string;
  highlightStyle: "blue" | "white";
  eyebrowLeft: string;
  eyebrowRight: string;
  isGrid: boolean;
  steps: QualificationStep[];
}

const DEFAULT_STEPS: QualificationStep[] = [
  { id: "capture", numberStr: "01", title: "CAPTURE", description: "Collect information" },
  { id: "qualify", numberStr: "02", title: "QUALIFY", description: "Understand the potential" },
  { id: "focus", numberStr: "03", title: "FOCUS", description: "Know who to follow up with" },
];

export function resolveQualificationData(config: ApplicationsConfig): QualificationFlowData {
  const cfg = { ...APPLICATIONS_DEFAULT_CONFIG, ...config };
  const isDefault = cfg.title === APPLICATIONS_DEFAULT_CONFIG.title;
  const steps = isDefault
    ? DEFAULT_STEPS
    : cfg.applications.map((a, i) => ({ id: a.id, numberStr: String(i + 1).padStart(2, "0"), title: a.title, description: a.description }));
  return {
    variant: "left", eyebrow: isDefault ? "LEAD" : cfg.eyebrow,
    title: isDefault ? "Start with the right prospects." : cfg.title,
    description: isDefault ? "A lead is a person or company that could become a customer. Salesforce helps teams capture and organize potential customers so they can understand who to follow up with and where to focus." : cfg.description,
    highlightPrefix: "The goal is simple:", highlightText: "help your team spend time on the prospects that matter.",
    highlightStyle: "blue", eyebrowLeft: "LEAD QUALIFICATION FLOW", eyebrowRight: "3 SIMPLE STEPS", isGrid: false, steps,
  };
}
