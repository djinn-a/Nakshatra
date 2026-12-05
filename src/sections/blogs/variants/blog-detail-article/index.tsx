"use client";
// Single responsibility: Token-driven BlogDetailArticle variant root with hero, 5 block types & inline newsletter.
import { Fragment } from "react";
import type { SectionRendererProps } from "@/types";
import { BLOGS_DEFAULT_CONFIG, type BlogsConfig } from "../../schema";
import { BlogDetailBlockRenderer } from "./components/blog-detail-block-renderer";
import { BlogDetailHeader } from "./components/blog-detail-header";
import { BlogDetailHero } from "./components/blog-detail-hero";
import { BlogNewsletterCard } from "./components/blog-newsletter-card";
import { resolveBlogDetailData } from "./constants/blog-detail-defaults";
import { resolveBlogDetailThemeVars } from "./constants/blog-detail-theme";
import shellStyles from "./styles/blog-detail-shell.module.css";
import typoStyles from "./styles/blog-detail-typography.module.css";

export function BlogDetailArticle({ config, theme, surface, resolvedTokens }: SectionRendererProps<BlogsConfig>) {
  const merged = { ...BLOGS_DEFAULT_CONFIG, ...config };
  const data = resolveBlogDetailData(merged);
  const vars = resolveBlogDetailThemeVars(theme, surface, resolvedTokens);

  return (
    <div style={vars} className={shellStyles.root}>
      <BlogDetailHero imageSrc={data.heroImageSrc} imageAlt={data.heroImageAlt} />
      <article className={shellStyles.article}>
        <BlogDetailHeader breadcrumbItems={data.breadcrumbItems} title={data.title} />
        <div className={shellStyles.sectionsStack}>
          {data.articleSections.map((topicSection, sectionIndex) => (
            <Fragment key={topicSection.id}>
              <section aria-labelledby={`section-heading-${topicSection.id}`} className={shellStyles.topicSection}>
                <h2 id={`section-heading-${topicSection.id}`} className={typoStyles.topicHeading}>
                  {topicSection.heading}
                </h2>
                {topicSection.blocks.map((block, blockIndex) => (
                  <BlogDetailBlockRenderer key={`${topicSection.id}-block-${blockIndex}`} block={block} />
                ))}
              </section>
              {data.newsletterBanner.insertAfterSectionIndex === sectionIndex && (
                <BlogNewsletterCard banner={data.newsletterBanner} />
              )}
            </Fragment>
          ))}
        </div>
      </article>
    </div>
  );
}
