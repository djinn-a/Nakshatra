"use client";
// Single responsibility: Minimal single-row Showroom utility bar (Search, Category mobile select, Capability select, Theme).
import { useMemo, type RefObject } from "react";
import { Columns2, Moon, Search, Sun, X } from "lucide-react";
import type { SectionCategory } from "@/types";
import { StudioSelect, type SelectOption } from "@/components/ui/studio-select";
import type { LibraryCapability, LibraryFilters, LibraryVariantItem } from "@/lib/library";
import { sectionRegistry } from "@/sections";

interface Props { filters: LibraryFilters; resultCount: number; searchRef: RefObject<HTMLInputElement | null>; duelFirst: LibraryVariantItem | null; onPatch: (next: Partial<LibraryFilters>) => void; onToggleTheme: () => void; onCancelDuel: () => void; }
const CAP_OPTS: readonly SelectOption<LibraryCapability | "all">[] = [{ value: "all", label: "All Capabilities" }, { value: "motion-bridge", label: "Motion Bridge" }, { value: "scroll-driven", label: "Scroll-Driven" }, { value: "interactive", label: "Interactive" }, { value: "media-rich", label: "Media Rich" }];

export function LibraryFilterBar({ filters, resultCount, searchRef, duelFirst, onPatch, onToggleTheme, onCancelDuel }: Props) {
  const isDark = filters.themePresetId === "midnight-dark";
  const catOpts = useMemo<SelectOption<SectionCategory | "all">[]>(() => [{ value: "all", label: "All Categories" }, ...sectionRegistry.list().map((d) => ({ value: d.id, label: d.name, hint: String(d.variants.length) }))], []);
  return (
    <div className="sticky top-0 z-20 -mx-4 mb-5 border-b border-white/[0.08] bg-[#07060d]/92 px-4 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[180px] flex-1">
          <Search className="pointer-events-none absolute top-2.5 left-3 h-3.5 w-3.5 text-zinc-500" />
          <input ref={searchRef} value={filters.query} onChange={(e) => onPatch({ query: e.target.value })} placeholder="Search variants..." className="h-8.5 w-full rounded-xl border border-white/[0.09] bg-white/[0.03] pr-8 pl-9 text-xs text-white outline-none transition placeholder:text-zinc-500 focus:border-violet-400/50" />
          {filters.query && <button type="button" onClick={() => onPatch({ query: "" })} aria-label="Clear search" className="absolute top-2 right-2.5 rounded p-0.5 text-zinc-400 hover:text-white"><X className="h-3.5 w-3.5" /></button>}
        </div>
        <div className="lg:hidden"><StudioSelect value={filters.category} options={catOpts} onChange={(category) => onPatch({ category })} ariaLabel="Filter by category" /></div>
        <StudioSelect value={filters.capability} options={CAP_OPTS} onChange={(capability) => onPatch({ capability })} ariaLabel="Filter by capability" />
        <button type="button" onClick={onToggleTheme} title="Flip theme (T)" className="inline-flex h-7.5 items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#141224]/90 px-2.5 text-[11px] font-medium text-zinc-200 transition hover:border-violet-400/45 hover:text-white">{isDark ? <Moon className="h-3.5 w-3.5 text-violet-300" /> : <Sun className="h-3.5 w-3.5 text-amber-300" />}{isDark ? "Dark" : "Light"}</button>
        <span className="ml-auto hidden font-mono text-[11px] text-zinc-500 sm:inline">{resultCount} shown</span>
      </div>
      {duelFirst && (
        <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-amber-400/35 bg-amber-500/12 px-3 py-1.5 text-xs text-amber-200">
          <span className="inline-flex items-center gap-1.5 truncate"><Columns2 className="h-3.5 w-3.5 shrink-0" />Comparing <strong>{duelFirst.label}</strong> — pick another <strong>{duelFirst.categoryName}</strong> variant</span>
          <button type="button" onClick={onCancelDuel} className="shrink-0 rounded-md px-2 py-0.5 text-[11px] text-amber-100 hover:bg-amber-500/20">Cancel</button>
        </div>
      )}
    </div>
  );
}
