// Single responsibility: Core article & block interfaces for blog-article-toc.
import type {
  BlogTocMediaCalloutData,
  BlogTocMediaImage,
  BlogTocNewsletterData,
} from "./blog-toc-callout-types";

export type { BlogTocMediaCalloutData, BlogTocMediaImage, BlogTocNewsletterData };

export interface BlogTocLabeledItem { id: string; label: string; description: string; }
export interface BlogTocTableRow { id: string; layer: string; focus: string; benefit: string; }
export interface BlogTocTableData {
  layerHeader: string;
  focusHeader: string;
  benefitHeader: string;
  rows: BlogTocTableRow[];
}
export interface BlogTocSubSection { id: string; subHeading: string; paragraphs: string[]; }
export interface BlogTocItem { id: string; label: string; }

export interface BlogTocBlock {
  id: string;
  tocLabel?: string;
  heading: string;
  leadBoldText?: string;
  paragraphs?: string[];
  labeledItems?: BlogTocLabeledItem[];
  bulletItems?: string[];
  table?: BlogTocTableData;
  closingBoldText?: string;
  closingParagraphs?: string[];
  subSections?: BlogTocSubSection[];
  newsletterCallout?: BlogTocNewsletterData;
  mediaCallout?: BlogTocMediaCalloutData;
}

export interface BlogTocArticleData {
  category: string;
  publishDate: string;
  articleTitle: string;
  bannerImage: BlogTocMediaImage;
  introText: string;
  lastUpdatedLabel: string;
  lastUpdatedDate: string;
  tocTitle: string;
  blocks: BlogTocBlock[];
}
