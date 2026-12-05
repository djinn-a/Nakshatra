// Single responsibility: Deterministic blog search normalization, index formatting & article filter.
import type { BlogArticleItemData } from "../../../schema";

export interface BlogFilterCriteria {
  readonly activeTabId: string;
  readonly allTabId?: string;
  readonly query: string;
}

export function normalizeBlogSearchQuery(rawQuery: string): string {
  return rawQuery.trim().replace(/\s+/g, " ").toLowerCase();
}

export function formatArticleIndex(zeroBasedIndex: number): string {
  const oneBased = Math.max(1, Math.floor(zeroBasedIndex) + 1);
  return String(oneBased).padStart(2, "0");
}

export function filterBlogArticles(
  articles: readonly BlogArticleItemData[],
  criteria: Readonly<BlogFilterCriteria>,
): BlogArticleItemData[] {
  const allId = criteria.allTabId ?? "all";
  const normalizedQuery = normalizeBlogSearchQuery(criteria.query);

  return articles.filter((article) => {
    const matchesCategory = criteria.activeTabId === allId || article.categoryId === criteria.activeTabId;
    if (!matchesCategory) return false;
    if (normalizedQuery.length === 0) return true;
    return (
      normalizeBlogSearchQuery(article.title).includes(normalizedQuery) ||
      normalizeBlogSearchQuery(article.description).includes(normalizedQuery) ||
      normalizeBlogSearchQuery(article.categoryLabel).includes(normalizedQuery)
    );
  });
}
