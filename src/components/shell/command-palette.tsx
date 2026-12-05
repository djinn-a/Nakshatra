"use client";

import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";

export interface CommandItem {
  id: string; label: string; group: string; hint?: string; onSelect: () => void;
}

export function CommandPalette({ open, items, onClose }: { open: boolean; items: CommandItem[]; onClose: () => void }) {
  const [query, setQuery] = useState("");
  useEffect(() => { if (!open) setQuery(""); }, [open]);
  if (!open) return null;

  const q = query.trim().toLowerCase();
  const filtered = items.filter((i) => `${i.label} ${i.group} ${i.hint ?? ""}`.toLowerCase().includes(q));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-3 pt-12 backdrop-blur-sm sm:px-4 sm:pt-20" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="ns-panel-in w-full max-w-lg overflow-hidden rounded-2xl border border-white/[0.1] bg-[#11101e] shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
        <div className="flex items-center gap-2.5 border-b border-white/[0.08] px-4 py-3">
          <Search className="h-4 w-4 text-violet-400" />
          <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search sections, pages, or actions..." className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500" />
          <button type="button" onClick={onClose} aria-label="Close palette" className="rounded-md p-1 text-zinc-500 hover:bg-white/5 hover:text-white"><X className="h-4 w-4" /></button>
        </div>
        <div className="ns-scroll max-h-[60dvh] overflow-y-auto p-2 sm:max-h-72">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-zinc-500">No matching commands found.</div>
          ) : filtered.map((item) => (
            <button key={item.id} type="button" onClick={() => { item.onSelect(); onClose(); }} className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs text-zinc-200 transition hover:bg-violet-500/15 hover:text-white">
              <span>{item.label}</span>
              <span className="rounded bg-white/[0.05] px-1.5 py-0.5 text-[10px] text-zinc-400">{item.hint ?? item.group}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
