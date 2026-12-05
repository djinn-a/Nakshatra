"use client";

import { useState } from "react";
import { Layers } from "lucide-react";
import type { PageSectionInstance } from "@/types";
import { sectionRegistry } from "@/sections";
import { PageMapRow } from "./page-map-row";

interface Props {
  sections: PageSectionInstance[]; selectedId: string | null;
  onSelect: (id: string) => void; onReorder: (fromIndex: number, toIndex: number) => void;
  onDuplicate: (id: string) => void; onHandoff: (id: string) => void; onRemove: (id: string) => void;
}

export function PageMapPanel(p: Props) {
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [overIdx, setOverIdx] = useState<number | null>(null);
  const reset = () => { setDragIdx(null); setOverIdx(null); };

  return (
    <div className="ns-panel-in flex min-h-0 flex-1 flex-col">
      <div className="flex items-center justify-between border-b border-white/[0.07] px-3.5 py-2.5">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
          <Layers className="h-3.5 w-3.5 text-violet-400" />Sections ({p.sections.length})
        </span>
        <span className="text-[10px] text-zinc-500">Drag to reorder</span>
      </div>
      <div className="ns-scroll flex-1 space-y-1.5 overflow-y-auto p-2.5">
        {p.sections.length === 0 ? (
          <div className="py-10 text-center text-[11px] text-zinc-500">Click + on any section in the library.</div>
        ) : p.sections.map((s, idx) => (
          <PageMapRow
            key={s.instanceId} section={s} index={idx} total={p.sections.length} label={sectionRegistry.get(s.sectionTypeId)?.name ?? s.sectionTypeId}
            selected={p.selectedId === s.instanceId} dropTarget={overIdx === idx && dragIdx !== null && dragIdx !== idx}
            onSelect={() => p.onSelect(s.instanceId)} onMoveUp={() => idx > 0 && p.onReorder(idx, idx - 1)} onMoveDown={() => idx < p.sections.length - 1 && p.onReorder(idx, idx + 1)}
            onDuplicate={() => p.onDuplicate(s.instanceId)} onHandoff={() => p.onHandoff(s.instanceId)} onRemove={() => p.onRemove(s.instanceId)}
            onDragStart={() => setDragIdx(idx)} onDragOver={(e) => { e.preventDefault(); if (overIdx !== idx) setOverIdx(idx); }}
            onDrop={() => { if (dragIdx !== null && dragIdx !== idx) p.onReorder(dragIdx, idx); reset(); }} onDragEnd={reset}
          />
        ))}
      </div>
    </div>
  );
}
