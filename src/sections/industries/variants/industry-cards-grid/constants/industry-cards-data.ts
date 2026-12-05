// Single responsibility: Default 6-card Industry Hub dataset & Lucide icon registry.
import type { ElementType } from "react";
import { Circle, Factory, GraduationCap, HeartPulse, Landmark, ShoppingCart, Users } from "lucide-react";
import { INDUSTRIES_DEFAULT_CONFIG, type IndustriesConfig } from "../../../schema";

export interface IndustryGridCardItem {
  id: string;
  iconName: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

const ICON_MAP: Record<string, ElementType> = {
  Landmark, HeartPulse, ShoppingCart, Factory, GraduationCap, Users,
};

export const getIndustryIcon = (name: string): ElementType => ICON_MAP[name] ?? Circle;

export const DEFAULT_INDUSTRY_CARDS: readonly IndustryGridCardItem[] = [
  { id: "ind-finance", iconName: "Landmark", title: "Financial Services", description: "Strengthen trust, manage risk and deliver secure, modern experiences at scale.", ctaLabel: "Explore", ctaHref: "#contact" },
  { id: "ind-health", iconName: "HeartPulse", title: "Healthcare", description: "Improve outcomes and experiences while navigating regulation and operational complexity.", ctaLabel: "Explore", ctaHref: "#contact" },
  { id: "ind-retail", iconName: "ShoppingCart", title: "Retail & Consumer", description: "Meet rising expectations with connected customer experiences and agile operations.", ctaLabel: "Explore", ctaHref: "#contact" },
  { id: "ind-manufacturing", iconName: "Factory", title: "Manufacturing", description: "Modernise operations, strengthen resilience and build a smarter, more connected future.", ctaLabel: "Explore", ctaHref: "#contact" },
  { id: "ind-education", iconName: "GraduationCap", title: "Education", description: "Enable better learning and administrative experiences through smart technology.", ctaLabel: "Explore", ctaHref: "#contact" },
  { id: "ind-public", iconName: "Users", title: "Public Sector", description: "Deliver better citizen services with secure, efficient and transparent digital solutions.", ctaLabel: "Explore", ctaHref: "#contact" },
];

export function resolveIndustryGridData(config: IndustriesConfig) {
  const cfg = { ...INDUSTRIES_DEFAULT_CONFIG, ...config };
  const isDefault = cfg.heading === INDUSTRIES_DEFAULT_CONFIG.heading;
  return {
    title: isDefault ? "From direction to durable delivery" : cfg.heading,
    cards: DEFAULT_INDUSTRY_CARDS,
  };
}
