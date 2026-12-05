"use client";
// Single responsibility: Header with total count badge, global search, StudioSelect category picker (with counts), and collapse toggle.
import Link from "next/link";
import type { RefObject } from "react";
import { ArrowUpRight, PanelLeftClose, Search, X } from "lucide-react";
import type { SectionCategory } from "@/types";
import { StudioSelect, type SelectOption } from "@/components/ui/studio-select";

interface Props {
  totalCount: number; shownCount: number; query: string; category: "all" | SectionCategory;
  categoryOptions: readonly SelectOption<"all" | SectionCategory>[]; searchInputRef?: RefObject<HTMLInputElement | null>;
  onQuery: (q: string) => void; onCategory: (c: "all" | SectionCategory) => void;
  onToggleCollapse?: () => void; onCloseMobile?: () => void;
}

export function SectionLibraryHeader(p: Props) {
  return (
    <div className="space-y-2 border-b border-white/[0.07] p-3">
      <div className="flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-semibold text-white">Sections</span>
          <span className="rounded-md border border-violet-400/25 bg-violet-600/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-violet-200">{p.totalCount}</span>
        </div>
        <div className="flex items-center gap-1">
          <Link href="/library" className="inline-flex items-center gap-0.5 rounded-lg px-1.5 py-1 text-[11px] text-violet-300 transition hover:bg-white/[0.05] hover:text-white">Full<ArrowUpRight className="h-3 w-3" /></Link>
          {p.onToggleCollapse && <button type="button" onClick={p.onToggleCollapse} title="Collapse Sections Library" aria-label="Collapse Sections Library" className="hidden rounded-lg p-1 text-zinc-400 transition hover:bg-white/[0.06] hover:text-white xl:inline-flex"><PanelLeftClose className="h-3.5 w-3.5" /></button>}
          {p.onCloseMobile && <button type="button" onClick={p.onCloseMobile} aria-label="Close library" className="rounded-lg p-1 text-zinc-400 hover:bg-white/5 hover:text-white xl:hidden"><X className="h-3.5 w-3.5" /></button>}
        </div>
      </div>
      <div className="relative">
        <Search className="pointer-events-none absolute top-2 left-2.5 h-3.5 w-3.5 text-zinc-500" />
        <input ref={p.searchInputRef} value={p.query} onChange={(e) => p.onQuery(e.target.value)} placeholder={`Search ${p.totalCount} components...`} className="h-8 w-full rounded-xl border border-white/[0.08] bg-white/[0.03] pr-7 pl-8 text-xs text-white outline-none transition placeholder:text-zinc-500 focus:border-violet-400/50" />
        {p.query && <button type="button" onClick={() => p.onQuery("")} aria-label="Clear search" className="absolute top-2 right-2 text-zinc-400 hover:text-white"><X className="h-3.5 w-3.5" /></button>}
      </div>
      <div className="flex items-center gap-2">
        <StudioSelect value={p.category} options={p.categoryOptions} onChange={p.onCategory} ariaLabel="Filter by category" className="min-w-0 flex-1" />
        <span className="shrink-0 font-mono text-[10px] text-zinc-500">{p.shownCount}/{p.totalCount}</span>
      </div>
    </div>
  );
}
