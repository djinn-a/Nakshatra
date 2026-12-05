"use client";

import { Maximize2, Minimize2 } from "lucide-react";
import type { CanvasMode } from "@/types";
import { StudioSelect, type SelectOption } from "@/components/ui/studio-select";
import { getTailwindBreakpoint } from "@/hooks/use-fluid-iframe-scale";
import { CanvasModeToggle } from "../canvas-mode-toggle";
import { ViewportSwitcher, type StudioViewport } from "../viewport-switcher";
import type { CanvasZoomMode } from "./use-iframe-scale";

interface Props {
  viewport: StudioViewport; canvasMode: CanvasMode; zoomMode: CanvasZoomMode;
  virtualWidth: number; scalePercent: number; previewFullscreen: boolean;
  onViewportChange: (v: StudioViewport) => void; onWidthChange: (w: number) => void;
  onCanvasModeChange: (m: CanvasMode) => void; onZoomChange: (z: CanvasZoomMode) => void;
  onToggleFullscreen: () => void;
}

const ZOOM_OPTS: readonly SelectOption<string>[] = [
  { value: "fit", label: "Fit" }, { value: "0.5", label: "50%" }, { value: "0.75", label: "75%" }, { value: "1", label: "100%" },
];

export function CanvasToolbar(p: Props) {
  const bp = getTailwindBreakpoint(p.virtualWidth);
  return (
    <div className="mb-2 flex w-full flex-nowrap items-center justify-between gap-1.5 rounded-xl border border-white/[0.07] bg-[#0e0c18]/80 px-2 py-1.5 backdrop-blur-md sm:mb-3 sm:gap-2 sm:px-3">
      <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
        <ViewportSwitcher value={p.viewport} onChange={p.onViewportChange} />
        <div className="hidden items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 md:flex">
          <input type="range" min={390} max={1440} step={2} value={p.virtualWidth} onChange={(e) => p.onWidthChange(Number(e.target.value))} aria-label="Fluid canvas width" className="h-1 w-24 accent-violet-500 xl:w-32" />
          <span className="font-mono text-[10px] text-zinc-200">{p.virtualWidth}px <span className="text-violet-300">· {bp}</span></span>
        </div>
        <CanvasModeToggle value={p.canvasMode} onChange={p.onCanvasModeChange} />
      </div>
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <span className="hidden font-mono text-[10px] text-zinc-500 xl:inline">{p.scalePercent}%</span>
        <StudioSelect value={String(p.zoomMode)} options={ZOOM_OPTS} onChange={(v) => p.onZoomChange(v === "fit" ? "fit" : (Number(v) as CanvasZoomMode))} ariaLabel="Canvas zoom" />
        <button type="button" onClick={p.onToggleFullscreen} title={p.previewFullscreen ? "Exit fullscreen" : "Fullscreen preview"} aria-label="Toggle fullscreen preview" className="flex h-7.5 w-7.5 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-zinc-300 transition hover:border-violet-400/35 hover:text-white">
          {p.previewFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
        </button>
      </div>
    </div>
  );
}
