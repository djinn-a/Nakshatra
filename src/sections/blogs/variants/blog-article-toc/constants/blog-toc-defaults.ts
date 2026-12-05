// Single responsibility: Default payload resolver for blog-article-toc with local-first assets.
import type { BlogsConfig } from "../../../schema";
import { ARTICLE_BLOCKS_A } from "./article-blocks-a";
import { ARTICLE_BLOCKS_B } from "./article-blocks-b";
import { ARTICLE_BLOCKS_C } from "./article-blocks-c";
import type { BlogTocArticleData, BlogTocBlock } from "./blog-toc-types";

const DEFAULT_BANNER_SRC = "/assets/images/green-institutional-campus.webp";
const DEFAULT_TITLE =
  "Why security architecture must precede digital: A futuristic approach for building resilient systems";
const DEFAULT_INTRO =
  "Imagine a brick and mortar house under construction, the sewer lines, sub-slab plumbing, and main electrical conduits follow the Structural Foundation & Framing stage. The external beautification, functions and displays like interiors, Smart home automation, high-end lighting fixtures and furniture follow later. Ever seen a house where this workflow order is not followed? If yes, then the house has a design flaw and beckons huge repair costs not to mention functional glitches.\nThe same applies to building security right from the scratch of a system architecture.";

function patchNewsletterBlock(block: BlogTocBlock, config: BlogsConfig): BlogTocBlock {
  if (!block.newsletterCallout) return block;
  return {
    ...block,
    newsletterCallout: {
      ...block.newsletterCallout,
      title: config.detailNewsletterHeading ?? block.newsletterCallout.title,
      description: config.detailNewsletterDescription ?? block.newsletterCallout.description,
      buttonText: config.detailNewsletterButtonText ?? block.newsletterCallout.buttonText,
    },
  };
}

export function resolveBlogTocData(config: BlogsConfig): BlogTocArticleData {
  const heroSrc = config.detailHeroImageSrc?.startsWith("/")
    ? config.detailHeroImageSrc
    : DEFAULT_BANNER_SRC;
  const blocks = [...ARTICLE_BLOCKS_A, ...ARTICLE_BLOCKS_B, ...ARTICLE_BLOCKS_C].map((block) =>
    patchNewsletterBlock(block, config),
  );

  return {
    category: "Cybersecurity",
    publishDate: "2 May 2025",
    articleTitle: config.detailTitle ?? DEFAULT_TITLE,
    bannerImage: { url: heroSrc, alt: config.detailTitle ?? DEFAULT_TITLE },
    introText: DEFAULT_INTRO,
    lastUpdatedLabel: "Last Updated",
    lastUpdatedDate: "April 30, 2026",
    tocTitle: "Table of Contents",
    blocks,
  };
}
