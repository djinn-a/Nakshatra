"use client";
// Single responsibility: Compact virtualized variant card for Studio left Sections Library panel.
import { memo } from "react";
import { ArrowLeftRight, Check, Eye, Plus } from "lucide-react";
import type { SectionDefinition, ThemePresetId } from "@/types";
import { LiveSectionThumb } from "@/components/ui/live-section-thumb";

interface Props {
  def: SectionDefinition<unknown>; variantId: string; title: string; subtitle: string;
  badge?: string; themePresetId: ThemePresetId; mode?: "add" | "swap"; isCurrent?: boolean;
  onAdd: () => void; onPreview: () => void;
}

export const SectionPreviewCard = memo(function SectionPreviewCard({
  def, variantId, title, subtitle, badge, themePresetId, mode = "add", isCurrent = false, onAdd, onPreview,
}: Props) {
  const isSwap = mode === "swap";
  return (
    <div className={`group rounded-xl border bg-[#11101d]/85 p-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(124,58,237,0.16)] ${isSwap && isCurrent ? "border-violet-400/70 ring-1 ring-violet-500/30" : "border-white/[0.08] hover:border-violet-400/40"}`}>
      <div onClick={isSwap ? onAdd : onPreview} className="relative cursor-pointer overflow-hidden rounded-lg border border-white/[0.07] bg-[#08070f]">
        <LiveSectionThumb sectionTypeId={def.id} variantId={variantId} themePresetId={themePresetId} config={def.defaultConfig as Record<string, unknown>} className="aspect-[16/10] w-full" />
        {isSwap && isCurrent ? <span className="pointer-events-none absolute top-1.5 left-1.5 inline-flex items-center gap-1 rounded-md border border-violet-400/40 bg-violet-600/90 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white backdrop-blur-md"><Check className="h-2.5 w-2.5" />Current</span>
          : badge && <span className="pointer-events-none absolute top-1.5 left-1.5 rounded-md border border-white/10 bg-black/75 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-zinc-200 backdrop-blur-md">{badge}</span>}
        <button type="button" onClick={(e) => { e.stopPropagation(); onPreview(); }} title="Full preview" aria-label={`Preview ${title}`} className="absolute top-1.5 right-1.5 rounded-lg border border-white/10 bg-black/70 p-1 text-zinc-200 opacity-100 backdrop-blur-md transition hover:border-violet-400/50 hover:text-white xl:opacity-0 xl:group-hover:opacity-100">
          <Eye className="h-3 w-3" />
        </button>
      </div>
      <div className="mt-2 flex items-center justify-between gap-2 px-0.5">
        <div className="min-w-0">
          <div className="truncate text-xs font-semibold text-white">{title}</div>
          <div className="truncate text-[10px] text-zinc-400">{subtitle}</div>
        </div>
        <button type="button" onClick={onAdd} disabled={isSwap && isCurrent} title={isSwap ? `Swap to ${title}` : `Add ${title}`} aria-label={isSwap ? `Swap to ${title}` : `Add ${title}`} className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition ${isSwap && isCurrent ? "border-violet-400/40 bg-violet-600/30 text-violet-200" : "border-violet-400/30 bg-violet-600/20 text-violet-200 hover:bg-violet-600 hover:text-white hover:shadow-[0_0_14px_rgba(124,58,237,0.5)]"}`}>
          {isSwap ? (isCurrent ? <Check className="h-3.5 w-3.5" /> : <ArrowLeftRight className="h-3.5 w-3.5" />) : <Plus className="h-3.5 w-3.5" />}
        </button>
      </div>
    </div>
  );
});
