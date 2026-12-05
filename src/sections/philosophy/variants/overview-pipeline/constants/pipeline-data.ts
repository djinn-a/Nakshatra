// Single responsibility: Default Cloud Security 5-stage pipeline data & config resolver.
import { PHILOSOPHY_DEFAULT_CONFIG, type PhilosophyConfig } from "../../../schema";

export interface PipelineCardItem {
  stepNumber: string;
  title: string;
  description: string;
}

export interface OverviewPipelineData {
  eyebrow: string;
  title: string;
  description: string;
  sectionTitle: string;
  sectionTag: string;
  footerText: string;
  footerHighlight: string;
  cards: PipelineCardItem[];
}

const DEFAULT_PIPELINE_DATA: OverviewPipelineData = {
  eyebrow: "CLOUD SECURITY ARCHITECTURE",
  title: "End-to-end cloud protection across every layer.",
  description:
    "Unified posture management connecting asset discovery, configuration guardrails, identity controls, and continuous runtime assurance.",
  sectionTitle: "CLOUD SECURITY LIFECYCLE PIPELINE",
  sectionTag: "END-TO-END COVERAGE",
  footerText: "CONTINUOUS PROTECTION ACROSS MULTI-CLOUD WORKLOADS",
  footerHighlight: "POSTURE_SYNC // ACTIVE",
  cards: [
    { stepNumber: "01", title: "Discover", description: "Map accounts, workloads, APIs, and shadow cloud assets." },
    { stepNumber: "02", title: "Harden", description: "Enforce baseline policies and prevent configuration drift." },
    { stepNumber: "03", title: "Govern", description: "Apply least-privilege identity and network boundaries." },
    { stepNumber: "04", title: "Detect", description: "Monitor telemetry streams for anomalous threat paths." },
    { stepNumber: "05", title: "Operate", description: "Automate remediation and track posture improvements." },
  ],
};

export function resolvePipelineData(config: PhilosophyConfig): OverviewPipelineData {
  const cfg = { ...PHILOSOPHY_DEFAULT_CONFIG, ...config };
  const isDefault = cfg.heading === PHILOSOPHY_DEFAULT_CONFIG.heading;
  return {
    ...DEFAULT_PIPELINE_DATA,
    eyebrow: isDefault ? DEFAULT_PIPELINE_DATA.eyebrow : cfg.badgeLabel,
    title: isDefault ? DEFAULT_PIPELINE_DATA.title : cfg.heading,
    description: cfg.description?.trim() ? cfg.description : DEFAULT_PIPELINE_DATA.description,
  };
}
