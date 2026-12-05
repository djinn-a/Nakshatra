"use client";

import { Download, FileText, Layers, PlugZap } from "lucide-react";
import type { HandoffThemeMode } from "@/lib/handoff";

export type HandoffTabId = "chunks" | "full" | "mcp";

interface Props {
  themeMode: HandoffThemeMode;
  tab: HandoffTabId;
  chunkCount: number;
  totalChars: number;
  onThemeMode: (m: HandoffThemeMode) => void;
  onTab: (t: HandoffTabId) => void;
  onDownload: () => void;
}

const MODES: { id: HandoffThemeMode; label: string }[] = [
  { id: "adaptive", label: "Auto (Light + Dark)" },
  { id: "dark", label: "Dark Only" },
  { id: "light", label: "Light Only" },
];

export function HandoffControlsBar(p: Props) {
  const pill = (on: boolean) => `rounded-md px-2.5 py-1 text-[11px] font-medium transition ${on ? "bg-violet-600 text-white" : "text-zinc-400 hover:text-zinc-200"}`;
  return (
    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3">
      <div className="flex flex-wrap items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-950 p-0.5">
        <button type="button" onClick={() => p.onTab("chunks")} className={`inline-flex items-center gap-1 ${pill(p.tab === "chunks")}`}><Layers className="h-3 w-3" />Chunked ({p.chunkCount})</button>
        <button type="button" onClick={() => p.onTab("full")} className={`inline-flex items-center gap-1 ${pill(p.tab === "full")}`}><FileText className="h-3 w-3" />Full ({(p.totalChars / 1000).toFixed(0)}k)</button>
        <button type="button" onClick={() => p.onTab("mcp")} className={`inline-flex items-center gap-1 ${pill(p.tab === "mcp")}`}><PlugZap className="h-3 w-3" />MCP</button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <div role="group" aria-label="Export theme mode" className="flex items-center gap-0.5 rounded-lg border border-zinc-800 bg-zinc-950 p-0.5">
          {MODES.map((m) => <button key={m.id} type="button" onClick={() => p.onThemeMode(m.id)} className={pill(p.themeMode === m.id)}>{m.label}</button>)}
        </div>
        <button type="button" onClick={p.onDownload} title="Download full markdown file to attach in chat" className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/40 bg-violet-600/15 px-2.5 py-1 text-[11px] font-semibold text-violet-200 transition hover:bg-violet-600 hover:text-white">
          <Download className="h-3.5 w-3.5" />Download .md
        </button>
      </div>
    </div>
  );
}
