// Single responsibility: Default Cloud Assurance 2x2 Loop data & config resolver.
import { PHILOSOPHY_DEFAULT_CONFIG, type PhilosophyConfig } from "../../../schema";

export interface LoopCardItem {
  stepNumber: string;
  title: string;
  description: string;
}

export interface AssuranceLoopData {
  eyebrow: string;
  title: string;
  description: string;
  panelEyebrow: string;
  statusText: string;
  footerBadge: string;
  cards: LoopCardItem[];
}

const DEFAULT_LOOP_DATA: AssuranceLoopData = {
  eyebrow: "CONTINUOUS ASSURANCE",
  title: "Maintain continuous cloud visibility.",
  description:
    "Pair real-time telemetry with rapid anomaly detection, guided containment, and closed-loop baseline hardening across every environment.",
  panelEyebrow: "CLOSED-LOOP ASSURANCE",
  statusText: "REACTIVE -> PROACTIVE",
  footerBadge: "CLOSED-LOOP TELEMETRY CYCLE",
  cards: [
    { stepNumber: "01", title: "MONITOR", description: "Stream audit logs, identity events, and runtime signals." },
    { stepNumber: "02", title: "DETECT", description: "Isolate anomalous behavior and lateral risk paths early." },
    { stepNumber: "03", title: "RESPOND", description: "Execute verified containment and targeted mitigation." },
    { stepNumber: "04", title: "HARDEN", description: "Feed operational lessons back into core policy baselines." },
  ],
};

export function resolveLoopData(config: PhilosophyConfig): AssuranceLoopData {
  const cfg = { ...PHILOSOPHY_DEFAULT_CONFIG, ...config };
  const isDefault = cfg.heading === PHILOSOPHY_DEFAULT_CONFIG.heading;
  return {
    ...DEFAULT_LOOP_DATA,
    eyebrow: isDefault ? DEFAULT_LOOP_DATA.eyebrow : cfg.badgeLabel,
    title: isDefault ? DEFAULT_LOOP_DATA.title : cfg.heading,
    description: cfg.description?.trim() ? cfg.description : DEFAULT_LOOP_DATA.description,
  };
}
