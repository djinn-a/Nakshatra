"use client";
// Single responsibility: Cached on-demand client fetcher for server-generated Playground variant handoff & source files.

import { useEffect, useState } from "react";
import type { SectionCategory, SurfaceVariant, ThemePresetId } from "@/types";

export interface VariantHandoffPayload {
  exportName: string;
  usageJsx: string;
  markdown: string;
  files: Array<{ path: string; content: string }>;
}

const CACHE = new Map<string, VariantHandoffPayload>();

export function useVariantHandoff(category: SectionCategory, variantId: string, theme: ThemePresetId, surface: SurfaceVariant) {
  const key = `${category}:${variantId}:${theme}:${surface}`;
  const [data, setData] = useState<VariantHandoffPayload | null>(() => CACHE.get(key) ?? null);
  const [loading, setLoading] = useState(!CACHE.has(key));

  useEffect(() => {
    const cached = CACHE.get(key);
    if (cached) { setData(cached); setLoading(false); return; }
    let active = true;
    setLoading(true);
    const qs = new URLSearchParams({ theme, surface }).toString();
    fetch(`/api/sections/${encodeURIComponent(category)}/${encodeURIComponent(variantId)}/handoff?${qs}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((payload: VariantHandoffPayload | null) => {
        if (!active || !payload) return;
        CACHE.set(key, payload);
        setData(payload);
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [category, variantId, theme, surface, key]);

  return { data, loading };
}
