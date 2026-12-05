// Single responsibility: Default Cloud Posture & Visibility steps data & resolver.
import { PHILOSOPHY_DEFAULT_CONFIG, type PhilosophyConfig } from "../../../schema";

export interface PostureStepCard {
  stepNumber: string;
  title: string;
  description: string;
}

export interface PostureStepsData {
  eyebrow: string;
  title: string;
  description: string;
  features: string[];
  panelEyebrow: string;
  statusText: string;
  cards: PostureStepCard[];
}

const DEFAULT_POSTURE_DATA: PostureStepsData = {
  eyebrow: "POSTURE & VISIBILITY",
  title: "Understand your cloud environment.",
  description:
    "Establish complete inventory coverage, real-time telemetry, and baseline alignment across distributed cloud accounts and clusters.",
  features: [
    "Automated discovery across multi-cloud accounts, VPCs, and Kubernetes clusters",
    "Real-time asset classification and ownership mapping for high-value workloads",
    "Continuous compliance evaluation against hardened industry security baselines",
  ],
  panelEyebrow: "POSTURE ANALYSIS FLOW",
  statusText: "LIVE // TELEMETRY",
  cards: [
    { stepNumber: "SOURCE", title: "ENVIRONMENT INPUT", description: "Cloud accounts, networks, identities, and cluster resources" },
    { stepNumber: "TELEMETRY", title: "VISIBILITY LAYER", description: "Topology mapping, state snapshots, and configuration change events" },
    { stepNumber: "BASELINE", title: "POSTURE OUTPUT", description: "Drift evaluation and prioritized risk signals against policy baselines" },
  ],
};

export function resolvePostureData(config: PhilosophyConfig): PostureStepsData {
  const cfg = { ...PHILOSOPHY_DEFAULT_CONFIG, ...config };
  const isDefault = cfg.heading === PHILOSOPHY_DEFAULT_CONFIG.heading;
  return {
    ...DEFAULT_POSTURE_DATA,
    eyebrow: isDefault ? DEFAULT_POSTURE_DATA.eyebrow : cfg.badgeLabel,
    title: isDefault ? DEFAULT_POSTURE_DATA.title : cfg.heading,
    description: cfg.description?.trim() ? cfg.description : DEFAULT_POSTURE_DATA.description,
  };
}
