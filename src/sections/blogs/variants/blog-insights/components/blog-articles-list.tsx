"use client";
// Single responsibility: Responsive horizontal snap carousel (mobile) & bordered vertical list (md+).
import { Fragment, useEffect } from "react";
import type { BlogArticleItemData } from "../../../schema";
import { formatArticleIndex } from "../constants/blog-filter";
import { useCarouselScroll } from "../hooks/use-carousel-scroll";
import { BlogCard } from "./blog-card";
import { BlogCarouselNav } from "./blog-carousel-nav";
import styles from "../styles/blog-list.module.css";
import tabStyles from "../styles/blog-tabs.module.css";

interface Props {
  readonly articles: readonly BlogArticleItemData[];
  readonly emptyStateMessage: string;
  readonly clearFiltersLabel: string;
  readonly hasActiveFilters: boolean;
  readonly onClearFilters: () => void;
}

export function BlogArticlesList({ articles, emptyStateMessage, clearFiltersLabel, hasActiveFilters, onClearFilters }: Props) {
  const { ref, canScrollPrev, canScrollNext, scrollPrev, scrollNext, resetScroll } = useCarouselScroll<HTMLDivElement>();
  useEffect(() => { resetScroll(); }, [articles, resetScroll]);
  const isEmpty = articles.length === 0;

  return (
    <div id="blog-articles-panel" role="tabpanel" aria-live="polite" className={styles.panel}>
      <div ref={ref} role="region" aria-label="Blog articles" className={styles.track}>
        {isEmpty ? (
          <div className={styles.empty}>
            <p className={styles.emptyMsg}>{emptyStateMessage}</p>
            {hasActiveFilters && (
              <button type="button" onClick={onClearFilters} className={`${tabStyles.tab} ${tabStyles.tabInactive}`}>{clearFiltersLabel}</button>
            )}
          </div>
        ) : (
          articles.map((article, index) => (
            <Fragment key={article.id}>
              <BlogCard article={article} indexLabel={formatArticleIndex(index)} />
              {index < articles.length - 1 && <hr className={styles.divider} />}
            </Fragment>
          ))
        )}
      </div>
      {!isEmpty && <BlogCarouselNav onPrev={scrollPrev} onNext={scrollNext} canScrollPrev={canScrollPrev} canScrollNext={canScrollNext} />}
    </div>
  );
}
