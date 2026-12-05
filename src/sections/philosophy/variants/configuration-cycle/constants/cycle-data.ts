// Single responsibility: Default Cloud Configuration Cycle data & config resolver.
import { PHILOSOPHY_DEFAULT_CONFIG, type PhilosophyConfig } from "../../../schema";

export interface CycleCardItem {
  stepNumber: string; phase: string; title: string; description: string; subDescription: string;
}

export interface ConfigurationCycleData {
  eyebrow: string; title: string; description: string;
  headerLeft: string; headerRight: string; footerText: string; footerHighlight: string;
  cards: CycleCardItem[];
}

const DEFAULT_CYCLE_DATA: ConfigurationCycleData = {
  eyebrow: "CONFIGURATION GUARDRAILS",
  title: "Build stronger cloud baselines.",
  description: "Prevent misconfiguration drift before deployment through automated policy checks, continuous validation, and safe remediation.",
  headerLeft: "CONTINUOUS CONFIGURATION CYCLE",
  headerRight: "GUARDRAILS // ENFORCED",
  footerText: "Preventative baselines eliminate recurring misconfigurations at scale.",
  footerHighlight: "POLICY_DRIFT // ZERO",
  cards: [
    { stepNumber: "01", phase: "PHASE ONE", title: "CONFIGURE", description: "Codify hardened landing zones, IAM templates, and network rules as code.", subDescription: "IaC Baselines - Policy Packs - Guardrail Templates" },
    { stepNumber: "02", phase: "PHASE TWO", title: "VALIDATE", description: "Continuously verify live cloud state against compliance and security policies.", subDescription: "CI/CD Gates - Drift Detection - Posture Audits" },
    { stepNumber: "03", phase: "PHASE THREE", title: "REMEDIATE", description: "Trigger guided or automated fixes with full audit trails and rollback safety.", subDescription: "Auto-Heal - Owner Routing - Verified Closure" },
  ],
};

export function resolveCycleData(config: PhilosophyConfig): ConfigurationCycleData {
  const cfg = { ...PHILOSOPHY_DEFAULT_CONFIG, ...config };
  const isDefault = cfg.heading === PHILOSOPHY_DEFAULT_CONFIG.heading;
  return {
    ...DEFAULT_CYCLE_DATA,
    eyebrow: isDefault ? DEFAULT_CYCLE_DATA.eyebrow : cfg.badgeLabel,
    title: isDefault ? DEFAULT_CYCLE_DATA.title : cfg.heading,
    description: cfg.description?.trim() ? cfg.description : DEFAULT_CYCLE_DATA.description,
  };
}
