"use client";
// Single responsibility: Fullscreen live multi-section /preview iframe modal for the Assemble Tray stack.

import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Monitor, Moon, Rocket, Smartphone, Sun, Tablet, X } from "lucide-react";
import type { CanvasMode, ThemePresetId } from "@/types";
import { trayItemsToSections, type TrayItem } from "@/lib/library";
import { StackPreviewStage } from "../shared/stack-preview-stage";

interface Props {
  items: readonly TrayItem[]; initialTheme: ThemePresetId;
  onClose: () => void; onShip: () => void;
}

export function TrayPreviewModal({ items, initialTheme, onClose, onShip }: Props) {
  const [width, setWidth] = useState(1440);
  const [theme, setTheme] = useState<ThemePresetId>(initialTheme);
  const [mode, setMode] = useState<CanvasMode>("interactive");
  const sections = useMemo(() => trayItemsToSections(items), [items]);
  if (typeof document === "undefined") return null;
  const vpBtn = (w: number) => `rounded-lg p-1.5 transition ${width === w ? "bg-violet-600 text-white" : "text-zinc-400 hover:bg-white/5 hover:text-white"}`;
  return createPortal(
    <div onClick={onClose} role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2 backdrop-blur-sm sm:p-4">
      <div onClick={(e) => e.stopPropagation()} className="ns-panel-in flex h-[92dvh] w-full max-w-7xl flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0e0c18] shadow-[0_24px_90px_rgba(0,0,0,0.85)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-3 py-2.5 sm:gap-3 sm:px-4 sm:py-3">
          <div className="min-w-0"><h3 className="truncate text-sm font-semibold text-white">Assembled Page Preview ({items.length} sections)</h3><p className="hidden text-[11px] text-zinc-400 sm:block">Scroll inside stage to test live choreography &amp; cross-section motion bridges.</p></div>
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <div className="flex items-center gap-0.5 rounded-xl border border-white/10 bg-white/[0.03] p-0.5">
              <button type="button" onClick={() => setWidth(1440)} title="Desktop 1440px" className={vpBtn(1440)}><Monitor className="h-3.5 w-3.5" /></button>
              <button type="button" onClick={() => setWidth(768)} title="Tablet 768px" className={vpBtn(768)}><Tablet className="h-3.5 w-3.5" /></button>
              <button type="button" onClick={() => setWidth(390)} title="Mobile 390px" className={vpBtn(390)}><Smartphone className="h-3.5 w-3.5" /></button>
            </div>
            <button type="button" onClick={() => setMode((m) => (m === "interactive" ? "compose" : "interactive"))} className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-medium text-zinc-200 hover:text-white">{mode === "interactive" ? "Live Motion" : "Frame 0"}</button>
            <button type="button" onClick={() => setTheme((t) => (t === "midnight-dark" ? "minimal-light" : "midnight-dark"))} className="rounded-xl border border-white/10 bg-white/[0.04] p-1.5 text-zinc-200 hover:text-white">{theme === "midnight-dark" ? <Moon className="h-3.5 w-3.5 text-violet-300" /> : <Sun className="h-3.5 w-3.5 text-amber-300" />}</button>
            <button type="button" onClick={onShip} className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-500"><Rocket className="h-3.5 w-3.5" />Ship to Project</button>
            <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/5 hover:text-white"><X className="h-4 w-4" /></button>
          </div>
        </div>
        <StackPreviewStage sections={sections} themePresetId={theme} canvasMode={mode} virtualWidth={width} title="Assembled tray live preview" />
      </div>
    </div>,
    document.body,
  );
}
