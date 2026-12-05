// Single responsibility: 8-card Cybersecurity capability data & config resolver.
import { APPLICATIONS_DEFAULT_CONFIG, type ApplicationsConfig } from "../../../schema";

export interface CodedCapabilityItem {
  id: string;
  code: string;
  category: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface CodedCapabilityGridData {
  eyebrow: string;
  title: string;
  subtitle: string;
  cards: CodedCapabilityItem[];
}

const DEFAULT_CARDS: CodedCapabilityItem[] = [
  { id: "cyb-01", code: "CYB:01", category: "CLOUD", title: "Cloud Security", description: "Stronger controls, visibility and confidence across your cloud environment.", ctaLabel: "Explore", ctaHref: "#cloud-security" },
  { id: "cyb-02", code: "CYB:02", category: "APPLICATION", title: "Application Security", description: "Build security into applications from design and development through to deployment.", ctaLabel: "Explore", ctaHref: "#application-security" },
  { id: "cyb-03", code: "CYB:03", category: "IDENTITY", title: "Identity Security", description: "Give the right people the right access while maintaining control as needs change.", ctaLabel: "Explore", ctaHref: "#identity-security" },
  { id: "cyb-04", code: "CYB:04", category: "DATA", title: "Data Security", description: "Protect sensitive data wherever it is created, used and stored.", ctaLabel: "Explore", ctaHref: "#data-security" },
  { id: "cyb-05", code: "CYB:05", category: "AI", title: "AI Security", description: "Adopt AI with practical guardrails for data, models, people and processes.", ctaLabel: "Explore", ctaHref: "#ai-security" },
  { id: "cyb-06", code: "CYB:06", category: "EXPOSURE", title: "Exposure Management", description: "Identify and prioritise the exposures creating the greatest business risk.", ctaLabel: "Explore", ctaHref: "#exposure-management" },
  { id: "cyb-07", code: "CYB:07", category: "VULNERABILITY", title: "Vulnerability Management", description: "Discover, prioritise and reduce vulnerability risk with greater consistency.", ctaLabel: "Explore", ctaHref: "#vulnerability-management" },
  { id: "cyb-08", code: "CYB:08", category: "OPERATIONS", title: "Managed Security", description: "Extend your security capacity with ongoing operations, governance and improvement.", ctaLabel: "Explore", ctaHref: "#managed-security" },
];

export function resolveCodedGridData(config?: Partial<ApplicationsConfig>): CodedCapabilityGridData {
  const cfg = { ...APPLICATIONS_DEFAULT_CONFIG, ...config };
  const isDefault = cfg.eyebrow === APPLICATIONS_DEFAULT_CONFIG.eyebrow;
  return {
    eyebrow: isDefault ? "OUR CYBERSECURITY CAPABILITIES" : cfg.eyebrow,
    title: isDefault ? "From transformation strategy to everyday operations." : cfg.title,
    subtitle: isDefault
      ? "From cloud and application security to identity, data, AI and ongoing security operations, we help strengthen the capabilities that matter most."
      : cfg.description,
    cards: DEFAULT_CARDS,
  };
}
