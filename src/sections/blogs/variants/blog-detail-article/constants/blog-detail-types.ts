// Single responsibility: Self-contained type contracts for BlogDetailArticle variant.
export type BlogTextTone = "primary" | "secondary";

export interface BlogBreadcrumbItem { readonly label: string; readonly href?: string; readonly isCurrent?: boolean; }
export interface BlogTextSegment { readonly text: string; readonly bold?: boolean; readonly tone?: BlogTextTone; }
export interface BlogDefinitionItem { readonly label: string; readonly description: string; readonly descriptionTone?: BlogTextTone; }

export type BlogArticleContentBlock =
  | { readonly type: "paragraph"; readonly text: string }
  | { readonly type: "rich-paragraph"; readonly segments: readonly BlogTextSegment[] }
  | { readonly type: "subheading"; readonly text: string }
  | { readonly type: "definition-list"; readonly items: readonly BlogDefinitionItem[] }
  | { readonly type: "bullet-list"; readonly items: readonly string[] };

export interface BlogArticleTopicSection {
  readonly id: string;
  readonly heading: string;
  readonly blocks: readonly BlogArticleContentBlock[];
}

export interface BlogNewsletterBannerData {
  readonly heading: string;
  readonly description: string;
  readonly emailPlaceholder: string;
  readonly buttonText: string;
  readonly disclaimer: string;
  readonly insertAfterSectionIndex: number;
}

export interface BlogDetailData {
  readonly heroImageSrc: string;
  readonly heroImageAlt: string;
  readonly breadcrumbItems: readonly BlogBreadcrumbItem[];
  readonly title: string;
  readonly articleSections: readonly BlogArticleTopicSection[];
  readonly newsletterBanner: BlogNewsletterBannerData;
}
