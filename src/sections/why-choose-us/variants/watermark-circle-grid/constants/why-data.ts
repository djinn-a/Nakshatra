// Single responsibility: Default 6-card value grid data & config resolver.
import { WHY_CHOOSE_US_DEFAULT_CONFIG, type WhyChooseUsConfig } from "../../../schema";

export type WatermarkIconKey = "scale" | "zap" | "shield" | "award" | "sliders" | "handshake";

export interface WatermarkCardItem {
  id: string;
  title: string;
  description: string;
  icon: WatermarkIconKey;
}

export interface WatermarkCircleGridData {
  eyebrow: string;
  title: string;
  cards: WatermarkCardItem[];
}

const DEFAULTS: WatermarkCircleGridData = {
  eyebrow: "WHY CHOOSE US",
  title: "Cybersecurity that creates lasting value.",
  cards: [
    { id: "card-1", title: "Meet industry and regulatory requirements", description: "We help you navigate regulatory requirements with practical, right-sized cybersecurity solutions.", icon: "scale" },
    { id: "card-2", title: "Faster response to threats", description: "Our monitoring, detection and response capabilities help minimise potential damage and speed up recovery.", icon: "zap" },
    { id: "card-3", title: "Stop attacks before they happen", description: "We identify vulnerabilities and proactively protect your business with advanced threat detection and real-time monitoring.", icon: "shield" },
    { id: "card-4", title: "Certified expertise", description: "Work with experienced security professionals who bring recognised certifications and deep industry knowledge.", icon: "award" },
    { id: "card-5", title: "Tailored solutions", description: "We design security strategies around your specific industry, technology environment and business goals.", icon: "sliders" },
    { id: "card-6", title: "Ongoing support and partnership", description: "We work as an extension of your team, providing continuous support and guidance as your needs evolve.", icon: "handshake" },
  ],
};

export function resolveWatermarkGridData(config?: Partial<WhyChooseUsConfig>): WatermarkCircleGridData {
  const cfg = { ...WHY_CHOOSE_US_DEFAULT_CONFIG, ...config };
  const isDefault = cfg.eyebrow === WHY_CHOOSE_US_DEFAULT_CONFIG.eyebrow;
  return {
    ...DEFAULTS,
    eyebrow: isDefault ? DEFAULTS.eyebrow : cfg.eyebrow,
    title: isDefault ? DEFAULTS.title : cfg.heading,
  };
}
