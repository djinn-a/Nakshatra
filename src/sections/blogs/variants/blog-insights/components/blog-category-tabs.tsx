"use client";
// Single responsibility: WAI-ARIA category tablist with Arrow/Home/End roving keyboard focus.
import type { KeyboardEvent } from "react";
import type { BlogCategoryTabData } from "../../../schema";
import styles from "../styles/blog-tabs.module.css";

interface Props {
  readonly tabs: readonly BlogCategoryTabData[];
  readonly activeTabId: string;
  readonly onSelectTab: (tabId: string) => void;
}

export function BlogCategoryTabs({ tabs, activeTabId, onSelectTab }: Props) {
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (tabs.length === 0) return;
    let next: number | null = null;
    if (event.key === "ArrowRight") next = (idx + 1) % tabs.length;
    else if (event.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    if (next === null || !tabs[next]) return;
    event.preventDefault();
    onSelectTab(tabs[next].id);
    event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]')?.[next]?.focus();
  };

  return (
    <div role="tablist" aria-label="Blog Categories" className={styles.tablist}>
      {tabs.map((tab, index) => {
        const isActive = tab.id === activeTabId;
        return (
          <button
            key={tab.id}
            id={`blog-tab-${tab.id}`}
            type="button"
            role="tab"
            tabIndex={isActive ? 0 : -1}
            aria-selected={isActive}
            aria-controls="blog-articles-panel"
            onClick={() => onSelectTab(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`${styles.tab} ${isActive ? styles.tabActive : styles.tabInactive}`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
