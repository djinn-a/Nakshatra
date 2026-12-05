"use client";
// Single responsibility: Expandable Assemble Tray list with Up/Down reorder, StudioSelect surface picker, and remove.

import { ArrowDown, ArrowUp, Trash2 } from "lucide-react";
import type { SurfaceVariant } from "@/types";
import { StudioSelect, type SelectOption } from "@/components/ui/studio-select";
import type { TrayItem } from "@/lib/library";

interface Props {
  items: readonly TrayItem[];
  onMove: (from: number, to: number) => void;
  onSurface: (id: string, surface: SurfaceVariant) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

const SURFACE_OPTS: readonly SelectOption<SurfaceVariant>[] = [
  { value: "inherit", label: "inherit" }, { value: "light", label: "light" }, { value: "dark", label: "dark" }, { value: "accent", label: "accent" },
];

export function AssembleTrayDrawer({ items, onMove, onSurface, onRemove, onClear }: Props) {
  return (
    <div className="mb-2 max-h-72 overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0e0c1a]/95 p-3 shadow-[0_20px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl">
      <div className="mb-2 flex items-center justify-between border-b border-white/[0.08] pb-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">Queued Sections ({items.length})</span>
        <button type="button" onClick={onClear} className="text-[11px] text-rose-300 transition hover:text-rose-200">Clear All</button>
      </div>
      <ul className="space-y-1.5">
        {items.map((item, idx) => (
          <li key={item.id} className="flex flex-wrap items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.03] px-2.5 py-2 sm:flex-nowrap">
            <span className="w-5 shrink-0 text-center font-mono text-[10px] text-zinc-500">{idx + 1}</span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs font-medium text-white">{item.label}</div>
              <div className="truncate text-[10px] text-zinc-400">{item.categoryName} · {item.variantId}</div>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <StudioSelect size="xs" value={item.surface} options={SURFACE_OPTS} onChange={(s) => onSurface(item.id, s)} ariaLabel="Section surface" />
              <button type="button" disabled={idx === 0} onClick={() => onMove(idx, idx - 1)} aria-label="Move up" className="rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white disabled:opacity-30"><ArrowUp className="h-3.5 w-3.5" /></button>
              <button type="button" disabled={idx === items.length - 1} onClick={() => onMove(idx, idx + 1)} aria-label="Move down" className="rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white disabled:opacity-30"><ArrowDown className="h-3.5 w-3.5" /></button>
              <button type="button" onClick={() => onRemove(item.id)} aria-label="Remove item" className="rounded-lg p-1 text-zinc-400 hover:bg-rose-500/20 hover:text-rose-200"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
