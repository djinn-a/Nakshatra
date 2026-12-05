"use client";
import { useMemo, useState, type RefObject } from "react";
import { Layers, PanelLeftOpen } from "lucide-react";
import type { PageSectionInstance, SectionCategory, SectionDefinition, ThemePresetId } from "@/types";
import type { SelectOption } from "@/components/ui/studio-select";
import { sectionRegistry } from "@/sections";
import { SectionLibraryHeader } from "./section-library-header";
import { SectionPreviewCard } from "./section-preview-card";
import { SectionPreviewModal } from "./section-preview-modal";
import { SwapModeBanner } from "./swap-mode-banner";

interface Props {
  themePresetId: ThemePresetId; searchInputRef?: RefObject<HTMLInputElement | null>;
  mobileOpen?: boolean; collapsed?: boolean; swapTarget?: PageSectionInstance | null;
  onCloseMobile?: () => void; onToggleCollapse?: () => void;
  onAddSection: (typeId: SectionCategory, variantId?: string) => void;
  onSwapVariant?: (variantId: string) => void; onExitSwap?: () => void;
}

export function SectionLibraryPanel({ themePresetId, searchInputRef, mobileOpen = false, collapsed = false, swapTarget = null, onCloseMobile, onToggleCollapse, onAddSection, onSwapVariant, onExitSwap }: Props) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | SectionCategory>("all");
  const [preview, setPreview] = useState<{ def: SectionDefinition<unknown>; variantId: string } | null>(null);
  const allDefs = useMemo(() => sectionRegistry.list(), []);
  const flatItems = useMemo(() => allDefs.flatMap((def) => def.variants.map((v) => ({ key: `${def.id}:${v.id}`, def, variant: v }))), [allDefs]);
  const catOpts = useMemo<SelectOption<"all" | SectionCategory>[]>(() => [{ value: "all", label: "All Categories", hint: String(flatItems.length) }, ...allDefs.map((d) => ({ value: d.id, label: d.name, hint: String(d.variants.length) }))], [allDefs, flatItems.length]);
  const activeCat = swapTarget ? swapTarget.sectionTypeId : category;
  const visible = useMemo(() => { const q = query.trim().toLowerCase(); return flatItems.filter((it) => (activeCat === "all" || it.def.id === activeCat) && (!q || `${it.def.name} ${it.variant.label} ${it.variant.layoutSummary} ${it.variant.id}`.toLowerCase().includes(q))); }, [flatItems, activeCat, query]);
  const swapDef = swapTarget ? sectionRegistry.get(swapTarget.sectionTypeId) : null;
  const swapCurLabel = swapDef?.variants.find((v) => v.id === swapTarget?.variantId)?.label ?? swapTarget?.variantId ?? "";
  if (collapsed && !mobileOpen) return (
    <aside className="hidden h-full w-10 shrink-0 flex-col items-center gap-3 border-r border-white/[0.08] bg-[#0b0a15]/85 py-3 xl:flex">
      <button type="button" onClick={onToggleCollapse} title="Expand Sections Library" aria-label="Expand Sections Library" className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/[0.06] hover:text-white"><PanelLeftOpen className="h-4 w-4" /></button>
      <span className="rounded-md bg-violet-600/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-violet-300">{flatItems.length}</span><Layers className="h-3.5 w-3.5 text-zinc-500" />
    </aside>
  );
  return (
    <>
      {mobileOpen && <div onClick={onCloseMobile} className="fixed inset-0 z-30 bg-black/60 backdrop-blur-xs xl:hidden" aria-hidden="true" />}
      <aside className={`${mobileOpen ? "fixed top-14 bottom-14 left-0 z-40 flex sm:bottom-0" : "hidden xl:flex"} w-[min(20rem,88vw)] shrink-0 flex-col border-r border-white/[0.08] bg-[#0b0a15]/95 backdrop-blur-md xl:static xl:h-full xl:w-76 xl:bg-[#0b0a15]/85`}>
        {swapTarget && swapDef && onExitSwap && <SwapModeBanner categoryName={swapDef.name} currentVariantLabel={swapCurLabel} onExit={onExitSwap} />}
        <SectionLibraryHeader totalCount={flatItems.length} shownCount={visible.length} query={query} category={activeCat} categoryOptions={catOpts} searchInputRef={searchInputRef} onQuery={setQuery} onCategory={(c) => { onExitSwap?.(); setCategory(c); }} onToggleCollapse={onToggleCollapse} onCloseMobile={onCloseMobile} />
        <div className="ns-scroll flex-1 space-y-2.5 overflow-y-auto p-3">
          {visible.length === 0 ? <div className="rounded-xl border border-dashed border-white/[0.08] p-6 text-center text-xs text-zinc-400">No matching components</div> : visible.map((it) => <SectionPreviewCard key={it.key} def={it.def} variantId={it.variant.id} title={it.variant.label} subtitle={it.variant.layoutSummary} badge={activeCat === "all" ? it.def.name : undefined} themePresetId={themePresetId} mode={swapTarget ? "swap" : "add"} isCurrent={swapTarget?.variantId === it.variant.id} onAdd={() => (swapTarget ? onSwapVariant?.(it.variant.id) : onAddSection(it.def.id, it.variant.id))} onPreview={() => setPreview({ def: it.def, variantId: it.variant.id })} />)}
        </div>
        {preview && <SectionPreviewModal def={preview.def} initialVariantId={preview.variantId} themePresetId={themePresetId} onClose={() => setPreview(null)} onAdd={(v) => { swapTarget ? onSwapVariant?.(v) : onAddSection(preview.def.id, v); setPreview(null); }} />}
      </aside>
    </>
  );
}
