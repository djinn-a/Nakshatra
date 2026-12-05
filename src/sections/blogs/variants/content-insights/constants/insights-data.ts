// Single responsibility: Default brand-neutral dataset with 100% local .webp images.
import { BLOGS_DEFAULT_CONFIG, type BlogsConfig } from "../../../schema";
import type { FeaturedInsightItem, InsightCardItem, TopicItem } from "./insights-types";

export const DEFAULT_TOPICS: readonly TopicItem[] = [
  { id: "all", label: "All" },
  { id: "cybersecurity", label: "Cybersecurity" },
  { id: "crm-platforms", label: "CRM & Platforms" },
  { id: "cloud", label: "Cloud" },
  { id: "ai-automation", label: "AI & Automation" },
  { id: "data-integration", label: "Data & Integration" },
  { id: "industries", label: "Industries" },
  { id: "case-studies", label: "Case Studies" },
];

export const DEFAULT_FEATURED: FeaturedInsightItem = {
  imageSrc: "/assets/images/green-institutional-campus.webp",
  imageAlt: "Enterprise technology campus",
  articleLabel: "ARTICLE",
  category: "Cybersecurity",
  title: "The evolving threat landscape in a connected world",
  description: "A practical look at the threats organisations face today — and the actions that strengthen resilience.",
  ctaLabel: "Read article",
  ctaHref: "#insight-featured",
};

export const DEFAULT_INSIGHT_CARDS: readonly InsightCardItem[] = [
  { id: "card-1", topic: "cloud", label: "ARTICLE", pill: "Cloud", title: "Building cloud foundations that scale with you", description: "Key considerations for creating secure, resilient and future-ready cloud environments.", dateInfo: "14 May 2025 · 6 min read", imageSrc: "/assets/images/cliffside-glass-pavilion.webp", imageAlt: "Cloud foundation", ctaLabel: "Read article", ctaHref: "#card-1" },
  { id: "card-2", topic: "cybersecurity", label: "ARTICLE", pill: "Cybersecurity", title: "Securing the enterprise in a hyperconnected era", description: "Explore advanced strategies to protect critical assets against emerging cyber threats.", dateInfo: "12 Apr 2025 · 5 min read", imageSrc: "/assets/images/pine-valley-dusk-cabin.webp", imageAlt: "Cybersecurity landscape", ctaLabel: "Read article", ctaHref: "#card-2" },
  { id: "card-3", topic: "cloud", label: "CASE STUDY", pill: "Cloud", title: "Migrating legacy systems without downtime", description: "How we helped a leading financial institution migrate securely to the public cloud.", dateInfo: "03 Mar 2025 · 8 min read", imageSrc: "/assets/images/scenic-foothills-highway.webp", imageAlt: "Cloud migration", ctaLabel: "Read case study", ctaHref: "#card-3" },
  { id: "card-4", topic: "crm-platforms", label: "ARTICLE", pill: "CRM & Platforms", title: "Maximizing ROI from your CRM investment", description: "Practical steps to improve user adoption and drive measurable platform value.", dateInfo: "21 Feb 2025 · 4 min read", imageSrc: "/assets/images/minimalist-courtyard-home.webp", imageAlt: "CRM architecture", ctaLabel: "Read article", ctaHref: "#card-4" },
];

export function resolveInsightsData(config: BlogsConfig) {
  const cfg = { ...BLOGS_DEFAULT_CONFIG, ...config };
  const isDefault = cfg.heading === BLOGS_DEFAULT_CONFIG.heading;
  return {
    eyebrow: isDefault ? "FEATURED CONTENT" : cfg.heading,
    topicEyebrow: "EXPLORE BY TOPIC",
    featured: DEFAULT_FEATURED,
    topics: DEFAULT_TOPICS,
    cards: DEFAULT_INSIGHT_CARDS,
  };
}
