"use client";
// Single responsibility: Stage toolbar with Fluid Breakpoint Slider (390-1440px), StudioSelect surface, Handoff & Source toggle, and Tray CTA.

import { Check, Code2, Monitor, Moon, Plus, Smartphone, Sun, Tablet } from "lucide-react";
import type { CanvasMode, SurfaceVariant, ThemePresetId } from "@/types";
import { StudioSelect, type SelectOption } from "@/components/ui/studio-select";
import { getTailwindBreakpoint } from "@/hooks/use-fluid-iframe-scale";

interface Props {
  width: number; mode: CanvasMode; theme: ThemePresetId; surface: SurfaceVariant;
  inTray: boolean; handoffOpen: boolean;
  onWidth: (w: number) => void; onMode: (m: CanvasMode) => void;
  onTheme: () => void; onSurface: (s: SurfaceVariant) => void;
  onAddTray: () => void; onToggleHandoff: () => void;
}

const SURFACE_OPTS: readonly SelectOption<SurfaceVariant>[] = [
  { value: "inherit", label: "Inherit" }, { value: "light", label: "Light" }, { value: "dark", label: "Dark" }, { value: "accent", label: "Accent" },
];

export function PlaygroundToolbar(p: Props) {
  const bp = getTailwindBreakpoint(p.width);
  const vpBtn = (w: number) => `rounded-lg p-1.5 transition ${p.width === w ? "bg-violet-600 text-white" : "text-zinc-400 hover:text-white"}`;
  return (
    <div className="ns-no-scrollbar flex flex-nowrap items-center justify-between gap-2 overflow-x-auto border-b border-white/[0.08] bg-[#0c0a17]/90 px-3 py-2 sm:flex-wrap sm:px-4">
      <div className="flex shrink-0 items-center gap-1.5 sm:flex-wrap sm:gap-2">
        <div className="flex items-center gap-0.5 rounded-xl border border-white/10 bg-white/[0.03] p-0.5">
          <button type="button" onClick={() => p.onWidth(1440)} title="Desktop 1440px" className={vpBtn(1440)}><Monitor className="h-3.5 w-3.5" /></button>
          <button type="button" onClick={() => p.onWidth(768)} title="Tablet 768px" className={vpBtn(768)}><Tablet className="h-3.5 w-3.5" /></button>
          <button type="button" onClick={() => p.onWidth(390)} title="Mobile 390px" className={vpBtn(390)}><Smartphone className="h-3.5 w-3.5" /></button>
        </div>
        <div className="hidden items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 sm:flex">
          <input type="range" min={390} max={1440} step={2} value={p.width} onChange={(e) => p.onWidth(Number(e.target.value))} aria-label="Fluid viewport width" className="h-1 w-24 accent-violet-500 sm:w-32" />
          <span className="font-mono text-[10px] text-zinc-200">{p.width}px <span className="text-violet-300">· {bp}</span></span>
        </div>
        <button type="button" onClick={() => p.onMode(p.mode === "compose" ? "interactive" : "compose")} className={`h-7.5 shrink-0 whitespace-nowrap rounded-xl border px-2.5 text-[11px] font-medium transition ${p.mode === "interactive" ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200" : "border-white/10 bg-white/[0.04] text-zinc-300"}`}>{p.mode === "interactive" ? "Live" : "Frame 0"}</button>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <StudioSelect prefix="Surface:" value={p.surface} options={SURFACE_OPTS} onChange={p.onSurface} ariaLabel="Surface preset" />
        <button type="button" onClick={p.onTheme} title="Toggle theme" className="rounded-xl border border-white/10 bg-white/[0.04] p-1.5 text-zinc-200 hover:text-white">{p.theme === "midnight-dark" ? <Moon className="h-3.5 w-3.5 text-violet-300" /> : <Sun className="h-3.5 w-3.5 text-amber-300" />}</button>
        <button type="button" onClick={p.onToggleHandoff} className={`inline-flex h-7.5 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border px-2.5 text-[11px] font-medium transition ${p.handoffOpen ? "border-violet-400/50 bg-violet-600/25 text-white" : "border-white/10 bg-white/[0.05] text-zinc-200 hover:text-white"}`}><Code2 className="h-3.5 w-3.5 text-violet-300" />Handoff &amp; Source</button>
        <button type="button" onClick={p.onAddTray} className="inline-flex h-7.5 shrink-0 items-center gap-1 whitespace-nowrap rounded-xl bg-violet-600 px-3 text-[11px] font-semibold text-white hover:bg-violet-500">{p.inTray ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}{p.inTray ? "Add Again" : "Add to Tray"}</button>
      </div>
    </div>
  );
}
