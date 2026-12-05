"use client";
// Single responsibility: Clean single-purpose "Handoff & Source" docked right panel for Playground.

import { Code2, X } from "lucide-react";
import type { SurfaceVariant, ThemePresetId } from "@/types";
import type { LibraryVariantItem } from "@/lib/library";
import { PlaygroundCodeTab } from "./playground-code-tab";

interface Props {
  entry: LibraryVariantItem;
  theme: ThemePresetId;
  surface: SurfaceVariant;
  onClose: () => void;
}

export function PlaygroundInspector({ entry, theme, surface, onClose }: Props) {
  return (
    <>
      <div onClick={onClose} className="fixed inset-0 z-30 bg-black/60 backdrop-blur-xs lg:hidden" aria-hidden="true" />
      <aside className="fixed top-14 right-0 bottom-14 z-40 flex w-[min(23rem,92vw)] shrink-0 flex-col border-l border-white/[0.08] bg-[#0b0a15]/98 backdrop-blur-md sm:bottom-0 lg:static lg:h-full lg:w-96 lg:bg-[#0b0a15]/95">
        <div className="flex items-center justify-between border-b border-white/[0.08] px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-white">
            <Code2 className="h-3.5 w-3.5 text-violet-400" />
            <span>Handoff &amp; Source</span>
          </div>
          <button type="button" onClick={onClose} aria-label="Close Handoff & Source" className="rounded-lg p-1 text-zinc-400 transition hover:bg-white/5 hover:text-white">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-hidden">
          <PlaygroundCodeTab entry={entry} theme={theme} surface={surface} />
        </div>
      </aside>
    </>
  );
}
