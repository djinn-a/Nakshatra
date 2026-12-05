"use client";

import { Layers, Play } from "lucide-react";
import type { CanvasMode } from "@/types";

interface Props {
  value: CanvasMode;
  onChange: (mode: CanvasMode) => void;
}

export function CanvasModeToggle({ value, onChange }: Props) {
  const btn = (active: boolean) =>
    `inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors ${
      active ? "bg-violet-600/85 text-white shadow-[0_0_12px_rgba(124,58,237,0.35)]" : "text-zinc-400 hover:text-zinc-200"
    }`;

  return (
    <div role="group" aria-label="Canvas mode" className="inline-flex h-7 items-center gap-0.5 rounded-lg border border-white/[0.08] bg-white/[0.03] p-0.5">
      <button type="button" onClick={() => onChange("compose")} title="Compose (100svh Frame 0)" aria-label="Compose mode" className={btn(value === "compose")}>
        <Layers className="h-3 w-3" /><span className="hidden min-[380px]:inline">Compose</span>
      </button>
      <button type="button" onClick={() => onChange("interactive")} title="Interactive Live Scroll" aria-label="Live interactive mode" className={btn(value === "interactive")}>
        <Play className="h-3 w-3" /><span className="hidden min-[380px]:inline">Live</span>
      </button>
    </div>
  );
}
