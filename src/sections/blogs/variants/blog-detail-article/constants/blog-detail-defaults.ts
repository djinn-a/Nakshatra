// Single responsibility: Default content payload & config merger for BlogDetailArticle.
import type { BlogsConfig } from "../../../schema";
import { ARTICLE_SECTIONS_PART_A } from "./article-sections-a";
import { ARTICLE_SECTIONS_PART_B } from "./article-sections-b";
import { ARTICLE_SECTIONS_PART_C } from "./article-sections-c";
import type { BlogDetailData } from "./blog-detail-types";

export const BLOG_DETAIL_DEFAULT_DATA: BlogDetailData = {
  heroImageSrc: "/assets/blog/blog.webp",
  heroImageAlt: "Maximizing Efficiency in Operations",
  breadcrumbItems: [
    { label: "HOME", href: "#home" },
    { label: "BLOGS", href: "#blogs" },
    { label: "MAXIMIZING EFFICIENCY IN OPERATIONS", isCurrent: true },
  ],
  title: "Maximizing Efficiency in Operations",
  articleSections: [...ARTICLE_SECTIONS_PART_A, ...ARTICLE_SECTIONS_PART_B, ...ARTICLE_SECTIONS_PART_C],
  newsletterBanner: {
    heading: "Stay Ahead in Polymer & Infrastructure Engineering",
    description: "Get practical insights on HDPE piping systems, polymer granules, industrial compliance, and manufacturing trends delivered to your inbox.",
    emailPlaceholder: "Work email",
    buttonText: "Subscribe",
    disclaimer: "By subscribing, you agree to receive YashPipe updates. You can unsubscribe at any time.",
    insertAfterSectionIndex: 5,
  },
};

export function resolveBlogDetailData(config: Partial<BlogsConfig>): BlogDetailData {
  const title = config.detailTitle?.trim() || BLOG_DETAIL_DEFAULT_DATA.title;
  return {
    ...BLOG_DETAIL_DEFAULT_DATA,
    heroImageSrc: config.detailHeroImageSrc?.trim() || BLOG_DETAIL_DEFAULT_DATA.heroImageSrc,
    heroImageAlt: title,
    title,
    breadcrumbItems: [
      { label: "HOME", href: "#home" },
      { label: "BLOGS", href: "#blogs" },
      { label: title.toUpperCase(), isCurrent: true },
    ],
    newsletterBanner: {
      ...BLOG_DETAIL_DEFAULT_DATA.newsletterBanner,
      heading: config.detailNewsletterHeading?.trim() || BLOG_DETAIL_DEFAULT_DATA.newsletterBanner.heading,
      description: config.detailNewsletterDescription?.trim() || BLOG_DETAIL_DEFAULT_DATA.newsletterBanner.description,
      buttonText: config.detailNewsletterButtonText?.trim() || BLOG_DETAIL_DEFAULT_DATA.newsletterBanner.buttonText,
    },
  };
}
