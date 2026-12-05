"use client";
// Single responsibility: BlogArticleToc variant root composing hero, responsive TOC & 8-block rail.
import { useId } from "react";
import type { SectionRendererProps } from "@/types";
import { BLOGS_DEFAULT_CONFIG, type BlogsConfig } from "../../schema";
import { BlogContentBlock } from "./components/blog-content-block";
import { BlogHeroBanner } from "./components/blog-hero-banner";
import { BlogTocSidebar } from "./components/blog-toc-sidebar";
import { resolveBlogTocData } from "./constants/blog-toc-defaults";
import { resolveBlogTocThemeVars } from "./constants/blog-toc-theme";
import shellStyles from "./styles/blog-toc-shell.module.css";

export function BlogArticleToc({ config, theme, surface }: Readonly<SectionRendererProps<BlogsConfig>>) {
  const uid = useId().replace(/:/g, "");
  const data = resolveBlogTocData({ ...BLOGS_DEFAULT_CONFIG, ...config });
  const themeVars = resolveBlogTocThemeVars(theme, surface);

  const blocksWithIds = data.blocks.map((block, index) => ({
    block,
    sectionId: `bat-${uid}-${block.id || index + 1}`,
  }));
  const tocItems = blocksWithIds.map(({ block, sectionId }) => ({
    id: sectionId,
    label: block.tocLabel || block.heading,
  }));

  return (
    <section style={themeVars} className={shellStyles.root} aria-label={data.articleTitle}>
      <div className={shellStyles.shell}>
        <div className={shellStyles.container}>
          <BlogHeroBanner category={data.category} publishDate={data.publishDate} articleTitle={data.articleTitle} bannerImage={data.bannerImage} introText={data.introText} />
          <div className={shellStyles.bodyGrid}>
            <BlogTocSidebar lastUpdatedLabel={data.lastUpdatedLabel} lastUpdatedDate={data.lastUpdatedDate} tocTitle={data.tocTitle} items={tocItems} />
            <div className={shellStyles.rail}>
              {blocksWithIds.map(({ block, sectionId }) => (
                <BlogContentBlock key={sectionId} sectionId={sectionId} block={block} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
