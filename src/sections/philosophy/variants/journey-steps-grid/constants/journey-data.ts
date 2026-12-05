// Single responsibility: Default Salesforce 5-step journey data with safe config fallback.
import { PHILOSOPHY_DEFAULT_CONFIG, type PhilosophyConfig } from "../../../schema";

export interface JourneyStepItem {
  id: string;
  numberStr: string;
  title: string;
  description: string;
  footerText: string;
}

export interface JourneyStepsData {
  eyebrow: string;
  title: string;
  description: string;
  cards: JourneyStepItem[];
}

const DEFAULT_CARDS: JourneyStepItem[] = [
  { id: "lead", numberStr: "01", title: "LEAD", description: "A potential customer shows interest.", footerText: "STEP 01 // STARTING POINT" },
  { id: "opportunity", numberStr: "02", title: "OPPORTUNITY", description: "A qualified lead becomes a real sales possibility.", footerText: "STEP 02 // QUALIFIED DEAL" },
  { id: "pipeline", numberStr: "03", title: "PIPELINE", description: "Active opportunities are organised and tracked.", footerText: "STEP 03 // ACTIVE VELOCITY" },
  { id: "forecast", numberStr: "04", title: "FORECAST", description: "The team gets a clearer view of what may come next.", footerText: "STEP 04 // PREDICTABILITY" },
  { id: "growth", numberStr: "05", title: "GROWTH", description: "Better visibility helps teams make better decisions.", footerText: "OUTCOME // COMPOUNDING" },
];

export function resolveJourneyStepsData(config: PhilosophyConfig): JourneyStepsData {
  const cfg = { ...PHILOSOPHY_DEFAULT_CONFIG, ...config };
  const isDefault = cfg.heading === PHILOSOPHY_DEFAULT_CONFIG.heading;
  return {
    eyebrow: isDefault ? "OUR CAPABILITIES" : cfg.badgeLabel,
    title: isDefault ? "From customer strategy to everyday experiences." : cfg.heading,
    description:
      cfg.description ||
      "We bring together strategy, experience, implementation, integration and ongoing improvement to make Salesforce work across your business.",
    cards: DEFAULT_CARDS,
  };
}
