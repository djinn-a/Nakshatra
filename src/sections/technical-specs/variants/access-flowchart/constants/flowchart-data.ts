// Single responsibility: Default Cloud Access Governance 3-tier flowchart data & resolver.
import { TECHNICAL_SPECS_DEFAULT_CONFIG, type TechnicalSpecsConfig } from "../../../schema";

export interface FlowchartNode {
  stepNumber: string; title: string; description: string;
}

export interface AccessFlowchartData {
  eyebrow: string; title: string; description: string; panelEyebrow: string; statusText: string;
  sources: [FlowchartNode, FlowchartNode, FlowchartNode];
  hub: FlowchartNode;
  outcome: FlowchartNode;
}

const DEFAULT_FLOWCHART_DATA: AccessFlowchartData = {
  eyebrow: "IDENTITY & ACCESS GOVERNANCE",
  title: "Control who and what has access.",
  description: "Unify human, service, and workload identities behind centralized least-privilege policies, short-lived credentials, and continuous audit trails.",
  panelEyebrow: "ACCESS GOVERNANCE FLOW",
  statusText: "ZERO_TRUST // MODEL",
  sources: [
    { stepNumber: "ACTOR 01", title: "USERS", description: "Operators & Admins" },
    { stepNumber: "ACTOR 02", title: "APPS", description: "APIs & Services" },
    { stepNumber: "ACTOR 03", title: "SYSTEMS", description: "Pipelines & Jobs" },
  ],
  hub: { stepNumber: "CENTRAL HUB", title: "POLICY ENGINE", description: "Role baselines · JIT expiry · Continuous verification" },
  outcome: { stepNumber: "FINAL OUTCOME", title: "VERIFIED LEAST-PRIVILEGE ACCESS", description: "Scoped permissions with complete real-time auditability" },
};

export function resolveFlowchartData(config: TechnicalSpecsConfig): AccessFlowchartData {
  const cfg = { ...TECHNICAL_SPECS_DEFAULT_CONFIG, ...config };
  const isDefault = cfg.title === TECHNICAL_SPECS_DEFAULT_CONFIG.title;
  return {
    ...DEFAULT_FLOWCHART_DATA,
    eyebrow: isDefault ? DEFAULT_FLOWCHART_DATA.eyebrow : cfg.eyebrow,
    title: isDefault ? DEFAULT_FLOWCHART_DATA.title : cfg.title,
    description: isDefault ? DEFAULT_FLOWCHART_DATA.description : cfg.description,
  };
}
