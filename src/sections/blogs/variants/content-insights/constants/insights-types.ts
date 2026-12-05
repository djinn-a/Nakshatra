// Single responsibility: Type definitions for ContentInsights blogs variant.
export interface TopicItem {
  id: string;
  label: string;
}

export interface FeaturedInsightItem {
  imageSrc: string;
  imageAlt: string;
  articleLabel: string;
  category: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface InsightCardItem {
  id: string;
  topic: string;
  label: string;
  pill: string;
  title: string;
  description: string;
  dateInfo: string;
  imageSrc: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
}
