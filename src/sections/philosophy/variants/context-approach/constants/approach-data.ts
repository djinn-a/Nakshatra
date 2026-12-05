// Single responsibility: Default brand-neutral data for Context Approach philosophy card.
import { PHILOSOPHY_DEFAULT_CONFIG, type PhilosophyConfig } from "../../../schema";

export interface ContextApproachData {
  eyebrow: string;
  title: string;
  description: string;
}

const DEFAULT_APPROACH: ContextApproachData = {
  eyebrow: "OUR APPROACH",
  title: "Start with the context, not the technology",
  description:
    "The same platform or security decision can have very different implications depending on your customers, operating model and risk profile. We take time to understand the forces shaping your industry, then help identify a practical response.",
};

export function resolveApproachData(config: PhilosophyConfig): ContextApproachData {
  const cfg = { ...PHILOSOPHY_DEFAULT_CONFIG, ...config };
  const isDefault = cfg.heading === PHILOSOPHY_DEFAULT_CONFIG.heading;
  return {
    eyebrow: isDefault ? DEFAULT_APPROACH.eyebrow : cfg.badgeLabel,
    title: isDefault ? DEFAULT_APPROACH.title : cfg.heading,
    description: cfg.description?.trim() ? cfg.description : DEFAULT_APPROACH.description,
  };
}
