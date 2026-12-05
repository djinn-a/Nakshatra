"use client";

import { useEffect, useState } from "react";
import type { CanvasMode, PageSectionInstance, StudioToPreviewMessage, ThemePresetId } from "@/types";
import { setVariantTextOverride } from "@/lib/text-content";
import { PreviewStage } from "./preview-stage";

interface PreviewState {
  sections: PageSectionInstance[]; themePresetId: ThemePresetId;
  selectedId: string | null; canvasMode: CanvasMode; selectable: boolean; resetKey: string;
  highlightedSlot?: { instanceId: string; slotId: string | null } | null;
}

function reduceMessage(prev: PreviewState | null, d: StudioToPreviewMessage): PreviewState | null {
  if (d.type === "ns:preview-patch-text" && prev) {
    return { ...prev, sections: prev.sections.map((s) => (s.instanceId === d.instanceId ? { ...s, config: setVariantTextOverride(s.config, d.variantId, d.slotId, d.value, d.defaultText, d.configKey) } : s)) };
  }
  if (d.type === "ns:preview-highlight-slot" && prev) return { ...prev, highlightedSlot: { instanceId: d.instanceId, slotId: d.slotId } };
  if (d.type === "ns:preview-sync") return { sections: d.page.sections, themePresetId: d.page.themePresetId, selectedId: d.selectedId ?? null, canvasMode: d.canvasMode ?? "compose", selectable: true, resetKey: `${d.page.id}:${d.canvasMode}` };
  if (d.type === "ns:preview-stack") {
    const key = d.sections.map((s) => `${s.sectionTypeId}:${s.variantId}`).join("+");
    return { sections: d.sections, themePresetId: d.themePresetId, selectedId: null, canvasMode: d.canvasMode ?? "compose", selectable: false, resetKey: `stack:${key}:${d.canvasMode}` };
  }
  if (d.type === "ns:preview-single") return { sections: [d.section], themePresetId: d.themePresetId, selectedId: null, canvasMode: d.canvasMode ?? "compose", selectable: false, resetKey: `${d.section.sectionTypeId}:${d.section.variantId}:${d.canvasMode}` };
  return prev;
}

export default function LivePreviewPage() {
  const [state, setState] = useState<PreviewState | null>(null);
  useEffect(() => {
    const onMsg = (e: MessageEvent<StudioToPreviewMessage>) => {
      if (e.origin === window.location.origin && e.data?.type) setState((p) => reduceMessage(p, e.data));
    };
    window.addEventListener("message", onMsg);
    window.parent?.postMessage({ type: "ns:preview-ready" }, window.location.origin);
    return () => window.removeEventListener("message", onMsg);
  }, []);
  useEffect(() => { if (state?.resetKey) window.scrollTo({ top: 0, behavior: "instant" }); }, [state?.resetKey]);
  if (!state) return <div className="flex h-screen items-center justify-center bg-zinc-950 text-xs text-zinc-500">Syncing live preview...</div>;
  if (state.sections.length === 0) return <div className="flex h-screen items-center justify-center bg-zinc-950 text-xs text-zinc-500">Empty canvas — add sections from the library.</div>;
  return <PreviewStage {...state} />;
}
