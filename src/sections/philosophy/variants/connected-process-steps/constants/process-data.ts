// Single responsibility: Default 3-step approach data & config resolver for Connected Process Steps.
import { PHILOSOPHY_DEFAULT_CONFIG, type PhilosophyConfig } from "../../../schema";

export type ProcessIconKey = "assess" | "strengthen" | "operate";

export interface ConnectedStepItem {
  id: string;
  title: string;
  description: string;
  icon: ProcessIconKey;
}

export interface ConnectedProcessData {
  eyebrow: string;
  title: string;
  subtitle: string;
  steps: ConnectedStepItem[];
}

const DEFAULTS: ConnectedProcessData = {
  eyebrow: "OUR APPROACH",
  title: "A security program built for your context",
  subtitle:
    "From cloud and application security to identity, data, AI and ongoing security operations, we help strengthen the capabilities that matter most.",
  steps: [
    { id: "assess", title: "Assess & Prioritise", description: "Understand your environment and identify what matters most.", icon: "assess" },
    { id: "strengthen", title: "Strengthen", description: "Improve the security capabilities that matter to your organisation.", icon: "strengthen" },
    { id: "operate", title: "Operate & Improve", description: "Provide ongoing operational support, governance and continuous improvement.", icon: "operate" },
  ],
};

export function resolveConnectedProcessData(config?: Partial<PhilosophyConfig>): ConnectedProcessData {
  const cfg = { ...PHILOSOPHY_DEFAULT_CONFIG, ...config };
  const isDefault = cfg.badgeLabel === PHILOSOPHY_DEFAULT_CONFIG.badgeLabel;
  return {
    ...DEFAULTS,
    eyebrow: isDefault ? DEFAULTS.eyebrow : cfg.badgeLabel,
    title: isDefault ? DEFAULTS.title : cfg.heading,
    subtitle: !isDefault && cfg.description ? cfg.description : DEFAULTS.subtitle,
  };
}
