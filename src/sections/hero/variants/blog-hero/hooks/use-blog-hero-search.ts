"use client";
// Single responsibility: Isolated CustomEvent bridge syncing BlogHero search with BlogInsights.
import { useCallback, useEffect, useState } from "react";

const EVENT_NAME = "ns:blog-search";
const STORE_KEY = "__NS_BLOG_SEARCH__";

type SearchWindow = Window & { [STORE_KEY]?: string };

function readGlobalQuery(): string {
  if (typeof window === "undefined") return "";
  return (window as SearchWindow)[STORE_KEY] ?? "";
}

function writeGlobalQuery(next: string): void {
  if (typeof window === "undefined") return;
  const win = window as SearchWindow;
  if (win[STORE_KEY] === next) return;
  win[STORE_KEY] = next;
  window.dispatchEvent(new CustomEvent<string>(EVENT_NAME, { detail: next }));
}

export function useBlogHeroSearch() {
  const [query, setLocalQuery] = useState<string>(readGlobalQuery);

  useEffect(() => {
    const onSync = (e: Event) => setLocalQuery((e as CustomEvent<string>).detail ?? "");
    window.addEventListener(EVENT_NAME, onSync);
    return () => {
      window.removeEventListener(EVENT_NAME, onSync);
      writeGlobalQuery("");
    };
  }, []);

  const setQuery = useCallback((next: string) => {
    setLocalQuery(next);
    writeGlobalQuery(next);
  }, []);

  return { query, setQuery };
}
