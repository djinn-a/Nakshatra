"use client";
// Single responsibility: Floating bottom Assemble Tray dock hosting drawer, preview, Save Template, and Ship modal.

import { useState } from "react";
import { BookmarkPlus, ChevronDown, ChevronUp, Eye, Layers, Rocket } from "lucide-react";
import type { ProjectSummary, SurfaceVariant, ThemePresetId } from "@/types";
import type { TrayItem } from "@/lib/library";
import { AssembleTrayDrawer } from "./assemble-tray-drawer";
import { SaveTemplateModal } from "./save-template-modal";
import { ShipToProjectModal } from "./ship-to-project-modal";
import { TrayPreviewModal } from "./tray-preview-modal";

interface Props {
  items: readonly TrayItem[]; projects: ProjectSummary[]; themePresetId: ThemePresetId;
  onMove: (from: number, to: number) => void; onSurface: (id: string, s: SurfaceVariant) => void;
  onRemove: (id: string) => void; onClear: () => void; onSavedTemplate?: (name: string) => void;
}

export function AssembleTrayDock({ items, projects, themePresetId, onMove, onSurface, onRemove, onClear, onSavedTemplate }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [saveOpen, setSaveOpen] = useState(false);
  const [shipOpen, setShipOpen] = useState(false);
  if (items.length === 0) return null;

  return (
    <>
      <div className="fixed right-3 bottom-16 left-3 z-30 mx-auto max-w-2xl sm:right-6 sm:bottom-5 sm:left-6">
        {expanded && <AssembleTrayDrawer items={items} onMove={onMove} onSurface={onSurface} onRemove={onRemove} onClear={() => { onClear(); setExpanded(false); }} />}
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-violet-400/35 bg-[#121022]/95 px-3 py-2 shadow-[0_16px_50px_rgba(124,58,237,0.3)] backdrop-blur-xl sm:gap-3 sm:px-4 sm:py-2.5">
          <button type="button" onClick={() => setExpanded((v) => !v)} className="flex min-w-0 items-center gap-2 text-left sm:gap-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-xs font-bold text-white">{items.length}</span>
            <div className="min-w-0">
              <div className="flex items-center gap-1 text-xs font-semibold text-white"><Layers className="h-3.5 w-3.5 shrink-0 text-violet-300" /><span className="truncate">Assemble Tray</span> {expanded ? <ChevronDown className="h-3.5 w-3.5 shrink-0 text-zinc-400" /> : <ChevronUp className="h-3.5 w-3.5 shrink-0 text-zinc-400" />}</div>
              <div className="truncate text-[10px] text-zinc-400">{items.map((i) => i.label).join(" → ")}</div>
            </div>
          </button>
          <div className="flex shrink-0 items-center gap-1.5">
            <button type="button" onClick={() => setPreviewOpen(true)} aria-label="Preview tray" className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/[0.05] px-2.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-white/10 hover:text-white"><Eye className="h-3.5 w-3.5" /><span className="hidden md:inline">Preview</span></button>
            <button type="button" onClick={() => setSaveOpen(true)} title="Save stack as Template" className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/[0.05] px-2.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-violet-400/40 hover:text-white"><BookmarkPlus className="h-3.5 w-3.5 text-violet-300" /><span className="hidden md:inline">Template</span></button>
            <button type="button" onClick={() => setShipOpen(true)} className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(124,58,237,0.45)] transition hover:bg-violet-500"><Rocket className="h-3.5 w-3.5" />Ship</button>
          </div>
        </div>
      </div>
      {previewOpen && <TrayPreviewModal items={items} initialTheme={themePresetId} onClose={() => setPreviewOpen(false)} onShip={() => { setPreviewOpen(false); setShipOpen(true); }} />}
      {saveOpen && <SaveTemplateModal items={items} initialTheme={themePresetId} onClose={() => setSaveOpen(false)} onSaved={(n) => { setSaveOpen(false); onSavedTemplate?.(n); }} />}
      {shipOpen && <ShipToProjectModal items={items} projects={projects} initialTheme={themePresetId} onClose={() => setShipOpen(false)} onShipped={() => { onClear(); setShipOpen(false); }} />}
    </>
  );
}
