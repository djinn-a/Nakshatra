"use client";

import { ChevronRight, Copy, Maximize2, Plus } from "lucide-react";
import type { Page, ThemePresetId } from "@/types";
import { StudioSelect, type SelectOption } from "@/components/ui/studio-select";
import type { StudioViewport } from "../viewport-switcher";

interface Props {
  page: Page; viewport: StudioViewport; duplicating: boolean;
  onUpdatePageInfo: (patch: { name?: string; description?: string }) => void;
  onViewportChange: (v: StudioViewport) => void; onThemeChange: (id: ThemePresetId) => void;
  onDuplicatePage: () => void; onFullscreenPreview: () => void; onFocusLibrary: () => void;
}

const VIEWPORTS: StudioViewport[] = ["desktop", "tablet", "mobile"];
const THEME_OPTS: readonly SelectOption<ThemePresetId>[] = [
  { value: "midnight-dark", label: "Midnight Dark" }, { value: "minimal-light", label: "Minimal Light" },
];

export function PageInfoTab(p: Props) {
  return (
    <div className="ns-panel-in ns-scroll flex-1 space-y-4 overflow-y-auto p-3.5">
      <section className="space-y-2">
        <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Page Info</div>
        <input aria-label="Page Name" value={p.page.name} onChange={(e) => p.onUpdatePageInfo({ name: e.target.value })} placeholder="Page name" className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-white outline-none transition focus:border-violet-400/60" />
        <textarea aria-label="Page Description" rows={2} value={p.page.description} onChange={(e) => p.onUpdatePageInfo({ description: e.target.value })} placeholder="Brief purpose of this page..." className="w-full resize-none rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-white outline-none transition placeholder:text-zinc-600 focus:border-violet-400/60" />
      </section>
      <section className="space-y-2.5 border-t border-white/[0.07] pt-3.5">
        <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Layout</div>
        <div className="grid grid-cols-3 gap-1 rounded-xl border border-white/[0.08] bg-white/[0.02] p-1">
          {VIEWPORTS.map((v) => (
            <button key={v} type="button" onClick={() => p.onViewportChange(v)} className={`rounded-lg py-1.5 text-[11px] font-medium capitalize transition ${p.viewport === v ? "bg-violet-600 text-white shadow-[0_0_12px_rgba(124,58,237,0.4)]" : "text-zinc-400 hover:text-zinc-200"}`}>{v}</button>
          ))}
        </div>
        <StudioSelect size="md" className="w-full" ariaLabel="Theme preset" value={p.page.themePresetId} options={THEME_OPTS} onChange={p.onThemeChange} />
      </section>
      <section className="space-y-1 border-t border-white/[0.07] pt-3.5">
        <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Quick Actions</div>
        <button type="button" disabled={p.duplicating} onClick={p.onDuplicatePage} className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs text-zinc-300 transition hover:bg-white/[0.05] hover:text-white disabled:opacity-50"><span className="inline-flex items-center gap-2"><Copy className="h-3.5 w-3.5 text-zinc-400" />{p.duplicating ? "Duplicating..." : "Duplicate Page"}</span><ChevronRight className="h-3.5 w-3.5 text-zinc-600" /></button>
        <button type="button" onClick={p.onFullscreenPreview} className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs text-zinc-300 transition hover:bg-white/[0.05] hover:text-white"><span className="inline-flex items-center gap-2"><Maximize2 className="h-3.5 w-3.5 text-zinc-400" />Fullscreen Preview</span><ChevronRight className="h-3.5 w-3.5 text-zinc-600" /></button>
        <button type="button" onClick={p.onFocusLibrary} className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs text-zinc-300 transition hover:bg-white/[0.05] hover:text-white"><span className="inline-flex items-center gap-2"><Plus className="h-3.5 w-3.5 text-violet-400" />Add Section</span><ChevronRight className="h-3.5 w-3.5 text-zinc-600" /></button>
      </section>
    </div>
  );
}
