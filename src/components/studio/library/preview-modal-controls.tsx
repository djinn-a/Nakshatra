"use client";

import { Layers, Monitor, Play, Smartphone } from "lucide-react";
import type { CanvasMode, SectionDefinition } from "@/types";
import type { StudioViewport } from "../viewport-switcher";

interface Props {
  variants: SectionDefinition<unknown>["variants"];
  variantId: string;
  viewport: Exclude<StudioViewport, "tablet">;
  canvasMode: CanvasMode;
  onVariant: (id: string) => void;
  onViewport: (v: Exclude<StudioViewport, "tablet">) => void;
  onMode: (m: CanvasMode) => void;
}

export function PreviewModalControls(p: Props) {
  const pill = (active: boolean) =>
    `inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium ${
      active ? "bg-indigo-600 text-white" : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
    }`;

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-950/60 px-3 py-2 sm:px-5 sm:py-2.5">
      <div className="flex flex-wrap items-center gap-1.5">
        {p.variants.map((v) => (
          <button key={v.id} type="button" onClick={() => p.onVariant(v.id)} className={pill(p.variantId === v.id)}>{v.label}</button>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 rounded-lg bg-zinc-900 p-0.5">
          <button type="button" onClick={() => p.onMode("compose")} className={pill(p.canvasMode === "compose")}><Layers className="h-3 w-3" />Frame 0</button>
          <button type="button" onClick={() => p.onMode("interactive")} className={pill(p.canvasMode === "interactive")}><Play className="h-3 w-3" />Interactive</button>
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-zinc-900 p-0.5">
          <button type="button" onClick={() => p.onViewport("desktop")} aria-label="Desktop preview" className={pill(p.viewport === "desktop")}><Monitor className="h-3 w-3" /></button>
          <button type="button" onClick={() => p.onViewport("mobile")} aria-label="Mobile preview" className={pill(p.viewport === "mobile")}><Smartphone className="h-3 w-3" /></button>
        </div>
      </div>
    </div>
  );
}
