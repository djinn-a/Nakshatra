"use client";
// Single responsibility: Presentational dual-mode Ship-to-Project modal using custom StudioSelect dropdowns.

import { createPortal } from "react-dom";
import { Rocket, X } from "lucide-react";
import type { ProjectSummary, ThemePresetId } from "@/types";
import { StudioSelect, type SelectOption } from "@/components/ui/studio-select";
import type { TrayItem } from "@/lib/library";
import { useShipTray } from "./use-ship-tray";

interface Props {
  items: readonly TrayItem[]; projects: ProjectSummary[]; initialTheme: ThemePresetId;
  onClose: () => void; onShipped: () => void;
}

const THEME_OPTS: readonly SelectOption<ThemePresetId>[] = [
  { value: "midnight-dark", label: "Midnight Dark" }, { value: "minimal-light", label: "Minimal Light" },
];

export function ShipToProjectModal({ items, projects, initialTheme, onClose, onShipped }: Props) {
  const s = useShipTray(items, projects, initialTheme, onShipped);
  if (typeof document === "undefined") return null;
  const tabCls = (on: boolean) => `flex-1 rounded-xl py-1.5 text-xs font-medium transition ${on ? "bg-violet-600 text-white" : "text-zinc-400 hover:text-white"}`;
  const projOpts = s.projects.map((p) => ({ value: p.id, label: p.name, hint: `${p.pageCount}p` }));
  const pageOpts = s.pages.map((p) => ({ value: p.id, label: p.name, hint: `${p.sectionCount}s` }));

  return createPortal(
    <div onClick={onClose} role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="ns-panel-in w-full max-w-md space-y-4 rounded-2xl border border-white/[0.1] bg-[#0f0d1b] p-5 shadow-2xl">
        <div className="flex items-center justify-between"><h3 className="text-sm font-semibold text-white">Ship {items.length} Sections to Studio</h3><button type="button" onClick={onClose} className="rounded-lg p-1 text-zinc-400 hover:text-white"><X className="h-4 w-4" /></button></div>
        <div className="flex gap-1 rounded-xl border border-white/[0.08] bg-white/[0.03] p-1"><button type="button" onClick={() => s.setMode("create")} className={tabCls(s.mode === "create")}>Create New Page</button><button type="button" onClick={() => s.setMode("append")} className={tabCls(s.mode === "append")}>Append to Page</button></div>
        <div className="space-y-3 text-xs">
          <div className="space-y-1"><span className="block text-zinc-400">Project</span><StudioSelect size="md" className="w-full" value={s.projectId} options={projOpts} onChange={s.setProjectId} ariaLabel="Project" /></div>
          {s.mode === "create" ? (
            <>
              <label className="block space-y-1"><span className="text-zinc-400">Page Name</span><input value={s.pageName} onChange={(e) => s.setPageName(e.target.value)} className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-white outline-none focus:border-violet-400/50" /></label>
              <div className="space-y-1"><span className="block text-zinc-400">Theme Preset</span><StudioSelect size="md" className="w-full" value={s.theme} options={THEME_OPTS} onChange={s.setTheme} ariaLabel="Theme preset" /></div>
            </>
          ) : (
            <div className="space-y-1"><span className="block text-zinc-400">Target Page</span><StudioSelect size="md" className="w-full" value={s.targetPageId} options={pageOpts} onChange={s.setTargetPageId} placeholder="No pages in project" disabled={pageOpts.length === 0} ariaLabel="Target page" /></div>
          )}
        </div>
        {s.err && <p className="text-xs text-rose-300">{s.err}</p>}
        <div className="flex justify-end gap-2 pt-1"><button type="button" onClick={onClose} className="rounded-xl border border-white/10 px-3.5 py-1.5 text-xs text-zinc-300 hover:text-white">Cancel</button><button type="button" disabled={s.busy} onClick={() => void s.ship()} className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"><Rocket className="h-3.5 w-3.5" />{s.busy ? "Shipping..." : "Ship & Open Studio"}</button></div>
      </div>
    </div>,
    document.body,
  );
}
