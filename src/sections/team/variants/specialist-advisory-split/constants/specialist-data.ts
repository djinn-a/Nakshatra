// Single responsibility: Default specialist advisory data & config resolver.
import { TEAM_DEFAULT_CONFIG, type TeamConfig } from "../../../schema";

export interface SpecialistCardItem {
  id: string;
  imageSrc: string;
  category: string;
  label: string;
  title: string;
  description: string;
  metadata: string;
}

export interface SpecialistAdvisoryData {
  eyebrow: string; title: string; subtitle: string;
  ctaLabel: string; ctaHref: string; supportingText: string;
  listLeft: string; listRight: string;
  cards: SpecialistCardItem[];
}

const DEFAULTS: SpecialistAdvisoryData = {
  eyebrow: "CYBERSECURITY",
  title: "Talk to the right security specialist.",
  subtitle: "Tell us where you need to strengthen security. Our specialists can help you understand the challenge, identify priorities and define the most useful next step.",
  ctaLabel: "Start a security conversation",
  ctaHref: "#contact",
  supportingText: "No obligation. Just a useful first conversation.",
  listLeft: "SECURITY SPECIALISTS",
  listRight: "DIRECT ARCHITECTURE ADVISORY",
  cards: [
    { id: "specialist-1", imageSrc: "/assets/images/minimalist-courtyard-home.webp", category: "SECURITY SPECIALIST", label: "ADVISORY // 01", title: "James Harvey", description: "Security strategy, risk & resilience", metadata: "Governance • Posture • Board Risk" },
    { id: "specialist-2", imageSrc: "/assets/images/evergreen-glass-retreat.webp", category: "SECURITY SPECIALIST", label: "ADVISORY // 02", title: "Elena Vance", description: "Cloud defense, IAM & zero-trust", metadata: "Cloud • Identity • Architecture" },
  ],
};

export function resolveSpecialistData(config?: Partial<TeamConfig>): SpecialistAdvisoryData {
  const cfg = { ...TEAM_DEFAULT_CONFIG, ...config };
  const isDefault = cfg.eyebrow === TEAM_DEFAULT_CONFIG.eyebrow;
  return {
    ...DEFAULTS,
    eyebrow: isDefault ? DEFAULTS.eyebrow : cfg.eyebrow,
    title: isDefault ? DEFAULTS.title : cfg.heading,
    subtitle: isDefault ? DEFAULTS.subtitle : cfg.description,
  };
}
