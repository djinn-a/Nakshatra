"use client";
// Single responsibility: Live pill search bar synced with BlogInsights via CustomEvent.
import type { FormEvent, KeyboardEvent } from "react";
import { Search } from "lucide-react";
import { useBlogHeroSearch } from "../hooks/use-blog-hero-search";
import styles from "../styles/blog-search-bar.module.css";

interface Props {
  readonly placeholder: string;
  readonly buttonAriaLabel: string;
}

export function BlogSearchBar({ placeholder, buttonAriaLabel }: Props) {
  const { query, setQuery } = useBlogHeroSearch();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    document.getElementById("blog-insights")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape" && query.length > 0) {
      event.preventDefault();
      setQuery("");
    }
  };

  return (
    <form role="search" onSubmit={handleSubmit} className={styles.form}>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        aria-label={placeholder}
        className={styles.input}
      />
      <button type="submit" aria-label={buttonAriaLabel} className={styles.submitBtn}>
        <Search className={styles.icon} aria-hidden="true" />
      </button>
    </form>
  );
}
