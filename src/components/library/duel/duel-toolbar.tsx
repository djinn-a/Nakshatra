"use client";
// Single responsibility: Synced toolbar inside Same-Category Compare Modal.
import { BarChart3, Columns2, Monitor, Moon, Smartphone, Sun, Tablet, X } from "lucide-react";
import type { CanvasMode, SurfaceVariant, ThemePresetId } from "@/types";
import { StudioSelect, type SelectOption } from "@/components/ui/studio-select";

interface Props {
  categoryName: string; width: number; theme: ThemePresetId; surface: SurfaceVariant; mode: CanvasMode; showMetrics: boolean;
  onWidth: (w: number) => void; onTheme: () => void; onSurface: (s: SurfaceVariant) => void;
  onMode: () => void; onToggleMetrics: () => void; onClose: () => void;
}
const SURFACE_OPTS: readonly SelectOption<SurfaceVariant>[] = [
  { value: "inherit", label: "Inherit" }, { value: "light", label: "Light" }, { value: "dark", label: "Dark" }, { value: "accent", label: "Accent" },
];

export function DuelToolbar(p: Props) {
  const vpBtn = (w: number) => `rounded-lg p-1.5 transition ${p.width === w ? "bg-violet-600 text-white" : "text-zinc-400 hover:text-white"}`;
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-2.5">
      <div className="flex items-center gap-2 text-xs font-semibold text-white"><Columns2 className="h-4 w-4 text-amber-300" />Compare · <span className="text-violet-300">{p.categoryName}</span></div>
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-0.5 rounded-xl border border-white/10 bg-white/[0.03] p-0.5">
          <button type="button" onClick={() => p.onWidth(1440)} className={vpBtn(1440)} title="Desktop 1440px"><Monitor className="h-3.5 w-3.5" /></button>
          <button type="button" onClick={() => p.onWidth(768)} className={vpBtn(768)} title="Tablet 768px"><Tablet className="h-3.5 w-3.5" /></button>
          <button type="button" onClick={() => p.onWidth(390)} className={vpBtn(390)} title="Mobile 390px"><Smartphone className="h-3.5 w-3.5" /></button>
        </div>
        <StudioSelect prefix="Surface:" value={p.surface} options={SURFACE_OPTS} onChange={p.onSurface} ariaLabel="Surface preset" />
        <button type="button" onClick={p.onMode} className="h-7.5 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 text-[11px] text-zinc-200 hover:text-white">{p.mode === "interactive" ? "Live Motion" : "Frame 0"}</button>
        <button type="button" onClick={p.onToggleMetrics} className={`inline-flex h-7.5 items-center gap-1 rounded-xl border px-2.5 text-[11px] font-medium transition ${p.showMetrics ? "border-violet-400/45 bg-violet-600/20 text-violet-100" : "border-white/10 bg-white/[0.04] text-zinc-300"}`}><BarChart3 className="h-3.5 w-3.5" />Metrics</button>
        <button type="button" onClick={p.onTheme} className="rounded-xl border border-white/10 bg-white/[0.04] p-1.5 text-zinc-200">{p.theme === "midnight-dark" ? <Moon className="h-3.5 w-3.5 text-violet-300" /> : <Sun className="h-3.5 w-3.5 text-amber-300" />}</button>
        <button type="button" onClick={p.onClose} aria-label="Close compare" className="rounded-lg p-1.5 text-zinc-400 hover:text-white"><X className="h-4 w-4" /></button>
      </div>
    </div>
  );
}
