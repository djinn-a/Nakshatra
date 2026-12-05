"use client";

import { ArrowDown, ArrowUp, Copy, FileCode2, GripVertical, Trash2 } from "lucide-react";
import type { PageSectionInstance } from "@/types";

interface Props {
  section: PageSectionInstance; index: number; total: number; label: string; selected: boolean; dropTarget: boolean;
  onSelect: () => void; onMoveUp: () => void; onMoveDown: () => void;
  onDuplicate: () => void; onHandoff: () => void; onRemove: () => void;
  onDragStart: () => void; onDragOver: (e: React.DragEvent) => void; onDrop: () => void; onDragEnd: () => void;
}

export function PageMapRow(p: Props) {
  return (
    <div
      draggable onDragStart={p.onDragStart} onDragOver={p.onDragOver} onDrop={p.onDrop} onDragEnd={p.onDragEnd} onClick={p.onSelect}
      className={`group relative flex cursor-grab items-center justify-between gap-1.5 rounded-xl border px-2.5 py-2 text-xs transition active:cursor-grabbing ${
        p.selected
          ? "border-violet-400/50 bg-violet-500/15 text-white shadow-[0_0_16px_rgba(124,58,237,0.18)]"
          : "border-transparent bg-white/[0.02] text-zinc-300 hover:border-white/[0.08] hover:bg-white/[0.05]"
      }`}
    >
      {p.dropTarget && <div className="pointer-events-none absolute inset-x-1 -top-1 h-0.5 rounded-full bg-violet-400 shadow-[0_0_8px_#8b5cf6]" />}
      <div className="flex min-w-0 items-center gap-1.5">
        <GripVertical className="h-3.5 w-3.5 shrink-0 text-zinc-600 group-hover:text-zinc-400" />
        <span className="w-4 shrink-0 font-mono text-[10px] text-zinc-500">{p.index + 1}</span>
        <span className="truncate font-medium">{p.label}</span>
      </div>
      <div className="flex shrink-0 items-center gap-0.5 opacity-100 transition xl:opacity-0 xl:group-hover:opacity-100">
        <button type="button" disabled={p.index === 0} onClick={(e) => { e.stopPropagation(); p.onMoveUp(); }} title="Move up" aria-label="Move section up" className="rounded-md p-1 text-zinc-400 hover:bg-white/10 hover:text-white disabled:opacity-25 xl:hidden"><ArrowUp className="h-3 w-3" /></button>
        <button type="button" disabled={p.index === p.total - 1} onClick={(e) => { e.stopPropagation(); p.onMoveDown(); }} title="Move down" aria-label="Move section down" className="rounded-md p-1 text-zinc-400 hover:bg-white/10 hover:text-white disabled:opacity-25 xl:hidden"><ArrowDown className="h-3 w-3" /></button>
        <button type="button" onClick={(e) => { e.stopPropagation(); p.onHandoff(); }} title="Section AI Prompt" aria-label="Section AI Prompt" className="rounded-md p-1 text-violet-300 hover:bg-violet-500/20"><FileCode2 className="h-3 w-3" /></button>
        <button type="button" onClick={(e) => { e.stopPropagation(); p.onDuplicate(); }} title="Duplicate" aria-label="Duplicate section" className="rounded-md p-1 text-zinc-400 hover:bg-white/10 hover:text-white"><Copy className="h-3 w-3" /></button>
        <button type="button" onClick={(e) => { e.stopPropagation(); p.onRemove(); }} title="Delete" aria-label="Delete section" className="rounded-md p-1 text-zinc-400 hover:bg-red-500/20 hover:text-red-400"><Trash2 className="h-3 w-3" /></button>
      </div>
    </div>
  );
}
