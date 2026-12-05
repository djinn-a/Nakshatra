"use client";
// Single responsibility: URL-synced Showroom filter state (?cat, ?cap, ?q, ?theme, ?density) + hotkeys (/, T).

import { useCallback, useEffect, useState, type RefObject } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { SectionCategory } from "@/types";
import type { LibraryCapability, LibraryDensity, LibraryFilters } from "@/lib/library";

function readFilters(sp: ReturnType<typeof useSearchParams>): LibraryFilters {
  const cat = (sp.get("cat") as SectionCategory | "all") || "all";
  const cap = (sp.get("cap") as LibraryCapability | "all") || "all";
  const theme = sp.get("theme") === "minimal-light" ? "minimal-light" : "midnight-dark";
  const density: LibraryDensity = sp.get("density") === "compact" ? "compact" : "comfortable";
  return { query: sp.get("q") ?? "", category: cat, capability: cap, themePresetId: theme, density };
}

export function useLibraryFilters(searchRef: RefObject<HTMLInputElement | null>) {
  const router = useRouter();
  const sp = useSearchParams();
  const [filters, setFilters] = useState<LibraryFilters>(() => readFilters(sp));
  const patch = useCallback((next: Partial<LibraryFilters>) => setFilters((prev) => ({ ...prev, ...next })), []);
  const toggleTheme = useCallback(() => {
    setFilters((prev) => ({ ...prev, themePresetId: prev.themePresetId === "midnight-dark" ? "minimal-light" : "midnight-dark" }));
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.query.trim()) params.set("q", filters.query.trim());
    if (filters.category !== "all") params.set("cat", filters.category);
    if (filters.capability !== "all") params.set("cap", filters.capability);
    if (filters.themePresetId !== "midnight-dark") params.set("theme", filters.themePresetId);
    if (filters.density !== "comfortable") params.set("density", filters.density);
    const qs = params.toString();
    if (qs !== sp.toString()) router.replace(qs ? `/library?${qs}` : "/library", { scroll: false });
  }, [filters, router, sp]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "/") { e.preventDefault(); searchRef.current?.focus(); }
      else if (e.key.toLowerCase() === "t") { e.preventDefault(); toggleTheme(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchRef, toggleTheme]);
  return { filters, patch, toggleTheme };
}
