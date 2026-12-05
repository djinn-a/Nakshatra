// Single responsibility: Default Cloud Security 4-Phase Operations data & resolver.
import { APPLICATIONS_DEFAULT_CONFIG, type ApplicationsConfig } from "../../../schema";

export interface PhaseCardItem {
  numberStr: string; phaseLabel: string; title: string; description: string; footerText: string;
}

export interface OperationsPhasesData {
  eyebrow: string; title: string; description: string; cards: PhaseCardItem[];
}

const DEFAULT_PHASES_DATA: OperationsPhasesData = {
  eyebrow: "CLOUD OPERATIONS",
  title: "From initial adoption to continuous operation.",
  description: "Four structured operational phases keep your cloud security architecture resilient, measurable, and aligned with engineering velocity.",
  cards: [
    { numberStr: "01", phaseLabel: "PHASE 1", title: "BASELINE", description: "Establish account inventory, scope boundaries, and initial posture benchmarks.", footerText: "Verified Cloud Asset Map" },
    { numberStr: "02", phaseLabel: "PHASE 2", title: "PRIORITIZE", description: "Correlate findings with exploitability context and eliminate low-value alert noise.", footerText: "Risk-Ranked Exposure Queue" },
    { numberStr: "03", phaseLabel: "PHASE 3", title: "REMEDIATE", description: "Coordinate targeted fixes across accountable engineering and platform teams.", footerText: "Automated Guardrail Fixes" },
    { numberStr: "04", phaseLabel: "PHASE 4", title: "SUSTAIN", description: "Track posture trends, report compliance readiness, and refine controls continuously.", footerText: "Executive Posture Telemetry" },
  ],
};

export function resolvePhasesData(config: ApplicationsConfig): OperationsPhasesData {
  const cfg = { ...APPLICATIONS_DEFAULT_CONFIG, ...config };
  const isDefault = cfg.title === APPLICATIONS_DEFAULT_CONFIG.title;
  return {
    ...DEFAULT_PHASES_DATA,
    eyebrow: isDefault ? DEFAULT_PHASES_DATA.eyebrow : cfg.eyebrow,
    title: isDefault ? DEFAULT_PHASES_DATA.title : cfg.title,
    description: isDefault ? DEFAULT_PHASES_DATA.description : cfg.description,
  };
}
