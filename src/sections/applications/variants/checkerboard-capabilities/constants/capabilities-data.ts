// Single responsibility: Default 7-capability dataset and config resolver for Checkerboard Capabilities.
import { APPLICATIONS_DEFAULT_CONFIG, type ApplicationsConfig } from "../../../schema";

export type CapabilityItem = {
  title: string;
  description: string;
  iconPath: string;
  theme: "blue" | "black";
  href: string;
};

export const CAPABILITIES_TITLE = "Find the capability you need";

export const CAPABILITIES_ITEMS: CapabilityItem[] = [
  { title: "Cybersecurity", description: "Comprehensive security solutions to protect your digital assets, identify risks, and build resilience.", iconPath: "/assets/solutions/cybersecurity.svg", theme: "blue", href: "#cybersecurity" },
  { title: "Salesforce Solutions", description: "Transform customer experiences and unlock growth with the power of Salesforce.", iconPath: "/assets/solutions/salesforce.svg", theme: "black", href: "#salesforce" },
  { title: "AI & Automation", description: "Leverage AI and automation to optimize operations and make smarter, faster decisions.", iconPath: "/assets/solutions/ai-automation.svg", theme: "blue", href: "#ai-automation" },
  { title: "Application Engineering", description: "Design, build, and modernize applications that drive business agility and innovation.", iconPath: "/assets/solutions/application-engineering.svg", theme: "black", href: "#application-engineering" },
  { title: "Cloud & Infrastructure", description: "Build secure, scalable, and high-performing cloud infrastructures.", iconPath: "/assets/solutions/cloud-infrastructure.svg", theme: "blue", href: "#cloud-infrastructure" },
  { title: "Managed Services", description: "Keep mission-critical platforms resilient, monitored, and continuously optimized around the clock.", iconPath: "/assets/solutions/managed-services.svg", theme: "black", href: "#managed-services" },
  { title: "Data & Integration", description: "Unify your data and systems to drive insights and power better outcomes.", iconPath: "/assets/solutions/data-integration.svg", theme: "blue", href: "#data-integration" },
];

export function resolveCapabilitiesTitle(config: ApplicationsConfig): string {
  const merged = { ...APPLICATIONS_DEFAULT_CONFIG, ...config };
  return merged.title !== APPLICATIONS_DEFAULT_CONFIG.title ? merged.title : CAPABILITIES_TITLE;
}
