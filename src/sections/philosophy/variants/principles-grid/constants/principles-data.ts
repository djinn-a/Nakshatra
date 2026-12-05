// Single responsibility: Neutral Architecture Studio defaults for Principles Grid.
import { PHILOSOPHY_DEFAULT_CONFIG, type PhilosophyConfig } from "../../../schema";

export interface PrincipleCard {
  number: string;
  title: string;
  description: string;
}

export interface PrinciplesGridData {
  eyebrow: string;
  title: string;
  description: string;
  principles: readonly PrincipleCard[];
}

const DEFAULT_PRINCIPLES: readonly PrincipleCard[] = [
  {
    number: "01", title: "STAY CLOSE TO THE REAL SITE",
    description: "We avoid getting lost in abstract trends. Every spatial decision is anchored to terrain, daylight, and how people genuinely inhabit the space.",
  },
  {
    number: "02", title: "MAKE COMPLEXITY EFFORTLESS",
    description: "Structural engineering and sustainable systems are inherently complex. Our craft abstracts that complexity into calm, intuitive environments.",
  },
  {
    number: "03", title: "BUILD FOR GENERATIONS",
    description: "We design places that mature with grace and adapt over decades. Short-term shortcuts create enduring friction; we architect for permanence.",
  },
  {
    number: "04", title: "WORK AS ONE STUDIO",
    description: "Great architecture emerges when client vision meets disciplined craft. We collaborate transparently with partners from first sketch to handover.",
  },
];

export function resolvePrinciplesData(config: PhilosophyConfig): PrinciplesGridData {
  const merged = { ...PHILOSOPHY_DEFAULT_CONFIG, ...config };
  const isDefault = merged.heading === PHILOSOPHY_DEFAULT_CONFIG.heading;

  return {
    eyebrow: isDefault ? "HOW WE WORK" : merged.badgeLabel,
    title: isDefault ? "Four Principles. One way of working" : merged.heading,
    description: merged.description ?? "We combine clear thinking, practical delivery and long-term partnership to make enduring architecture work in the real world.",
    principles: DEFAULT_PRINCIPLES,
  };
}
