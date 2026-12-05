// Single responsibility: Default 01-03 process cards and config resolver for Gradient Process Cards.
import { PHILOSOPHY_DEFAULT_CONFIG, type PhilosophyConfig } from "../../../schema";

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  iconPath: string;
};

export const PROCESS_HEADING = "From direction to durable delivery";

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Clarify",
    description: "What success looks like and where to focus first.",
    iconPath: "/assets/solutions/process-clarify.svg",
  },
  {
    number: "02",
    title: "Deliver",
    description: "The capabilities, integrations and experiences that create progress.",
    iconPath: "/assets/solutions/process-deliver.svg",
  },
  {
    number: "03",
    title: "Embed and improve",
    description: "Through adoption, governance and managed support.",
    iconPath: "/assets/solutions/process-embed.svg",
  },
];

export function resolveProcessHeading(config: PhilosophyConfig): string {
  const merged = { ...PHILOSOPHY_DEFAULT_CONFIG, ...config };
  return merged.heading !== PHILOSOPHY_DEFAULT_CONFIG.heading ? merged.heading : PROCESS_HEADING;
}
