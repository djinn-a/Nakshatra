// Single responsibility: Default content & config resolver for Split Narrative Media About.
import { ABOUT_DEFAULT_CONFIG, type AboutConfig } from "../../../schema";

export interface SplitNarrativeData {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  imageSrc: string;
  imageAlt: string;
}

const DEFAULTS: SplitNarrativeData = {
  eyebrow: "ABOUT CYBERSECURITY",
  title: "Turn security complexity into practical progress",
  paragraphs: [
    "As digital estates expand, the attack surface grows exponentially. Organizations struggle to maintain visibility across fragmented environments, leading to accumulated technical debt and unchecked risk.",
    "We bridge the gap between technical vulnerability and business risk, translating complex threat landscapes into actionable, prioritized roadmaps that defend what matters most.",
  ],
  imageSrc: "/assets/images/green-institutional-campus.webp",
  imageAlt: "Cybersecurity risk architecture and modern enterprise campus",
};

export function resolveSplitNarrativeData(config?: Partial<AboutConfig>): SplitNarrativeData {
  const cfg = { ...ABOUT_DEFAULT_CONFIG, ...config };
  const isDefault = cfg.badgeLabel === ABOUT_DEFAULT_CONFIG.badgeLabel;
  return {
    eyebrow: isDefault ? DEFAULTS.eyebrow : cfg.badgeLabel,
    title: isDefault ? DEFAULTS.title : cfg.heading,
    paragraphs: !isDefault && cfg.supportingText ? [cfg.supportingText] : DEFAULTS.paragraphs,
    imageSrc: cfg.bannerImage || DEFAULTS.imageSrc,
    imageAlt: DEFAULTS.imageAlt,
  };
}
