"use client";
// Single responsibility: Token-driven BlogInsights variant root with tabs, live search & article list.
import { useMemo, useState } from "react";
import type { SectionRendererProps } from "@/types";
import { BLOGS_DEFAULT_CONFIG, type BlogsConfig } from "../../schema";
import { BlogArticlesList } from "./components/blog-articles-list";
import { BlogCategoryTabs } from "./components/blog-category-tabs";
import { filterBlogArticles } from "./constants/blog-filter";
import { resolveBlogInsightsThemeVars } from "./constants/blog-insights-theme";
import { useBlogInsightsSearch } from "./hooks/use-blog-insights-search";
import styles from "./styles/blog-insights-shell.module.css";

export function BlogInsights({ config, theme, surface, resolvedTokens }: SectionRendererProps<BlogsConfig>) {
  const merged = { ...BLOGS_DEFAULT_CONFIG, ...config };
  const vars = resolveBlogInsightsThemeVars(theme, surface, resolvedTokens);
  const [activeTabId, setActiveTabId] = useState<string>("all");
  const { query, setQuery } = useBlogInsightsSearch();

  const allTabs = useMemo(() => [{ id: "all", label: merged.allCategoriesLabel }, ...merged.categories], [merged.allCategoriesLabel, merged.categories]);
  const filteredArticles = useMemo(() => filterBlogArticles(merged.articles, { activeTabId, allTabId: "all", query }), [merged.articles, activeTabId, query]);
  const hasActiveFilters = activeTabId !== "all" || query.trim().length > 0;
  const handleClearFilters = () => { setActiveTabId("all"); setQuery(""); };

  return (
    <section id="blog-insights" aria-label={merged.heading} style={vars} className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.headerBlock}>
          <div className={styles.headingWrap}>
            <h2 className={styles.heading}>{merged.heading}</h2>
          </div>
          <BlogCategoryTabs tabs={allTabs} activeTabId={activeTabId} onSelectTab={setActiveTabId} />
        </div>
        <div className={styles.listOuter}>
          <BlogArticlesList
            articles={filteredArticles}
            emptyStateMessage={merged.emptyStateMessage}
            clearFiltersLabel={merged.clearFiltersLabel}
            hasActiveFilters={hasActiveFilters}
            onClearFilters={handleClearFilters}
          />
        </div>
      </div>
    </section>
  );
}
