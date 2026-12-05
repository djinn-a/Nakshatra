"use client";
// Single responsibility: Async cached hook fetching server-computed Page/Section AI Handoff data.
import { useEffect, useState } from "react";
import type { Page } from "@/types";
import type { HandoffChunk, HandoffThemeMode } from "@/lib/handoff";
import type { HandoffTarget } from "./handoff-modal";

export interface HandoffModalPayload { markdown: string; chunks: HandoffChunk[]; mcpPrompt: string; }
const CACHE = new Map<string, HandoffModalPayload>();

export function useHandoffModalData(page: Page, target: HandoffTarget | null, themeMode: HandoffThemeMode) {
  const tKey = target ? (target.kind === "page" ? "page" : target.instanceId) : "none";
  const cacheKey = `${page.id}:${page.compositionHash}:${page.name}:${page.description}:${tKey}:${themeMode}`;
  const [data, setData] = useState<HandoffModalPayload | null>(() => (target ? CACHE.get(cacheKey) ?? null : null));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!target || page.sections.length === 0) { setData(null); setError(null); setLoading(false); return; }
    const cached = CACHE.get(cacheKey);
    if (cached) { setData(cached); setError(null); setLoading(false); return; }
    let active = true;
    setLoading(true);
    setError(null);
    fetch(`/api/pages/${encodeURIComponent(page.id)}/handoff`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ page, target, themeMode }),
    })
      .then(async (r) => {
        const json = (await r.json().catch(() => ({}))) as { data?: HandoffModalPayload | null; message?: string };
        if (!r.ok) throw new Error(json.message ?? `Handoff failed (${r.status})`);
        return json.data ?? null;
      })
      .then((res) => { if (!active) return; if (res) CACHE.set(cacheKey, res); setData(res); })
      .catch((e: unknown) => { if (active) { setData(null); setError(e instanceof Error ? e.message : "Failed to generate handoff."); } })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [page, target, themeMode, cacheKey]);

  return { data, loading, error };
}

export function downloadHandoffFile(pageName: string, markdown: string) {
  const slug = pageName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "page";
  const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `${slug}-handoff.md` });
  a.click();
  URL.revokeObjectURL(a.href);
}