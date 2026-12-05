"use client";
// Single responsibility: Compact virtualized 16:10 Showroom card with strict same-category Compare lock.

import { memo } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Columns2, Plus } from "lucide-react";
import type { ThemePresetId } from "@/types";
import { LiveSectionThumb } from "@/components/ui/live-section-thumb";
import type { LibraryVariantItem } from "@/lib/library";
import { ShowroomCardBadges } from "./showroom-card-badges";

interface Props {
  item: LibraryVariantItem; themePresetId: ThemePresetId;
  inTray: boolean; inDuel: boolean; duelDisabledReason: string | null;
  onAddTray: (item: LibraryVariantItem) => void; onToggleDuel: (item: LibraryVariantItem) => void;
}

export const ShowroomCard = memo(function ShowroomCard({ item, themePresetId, inTray, inDuel, duelDisabledReason, onAddTray, onToggleDuel }: Props) {
  const href = `/library/${item.category}/${item.variantId}`;
  return (
    <article className={`group flex flex-col overflow-hidden rounded-2xl border bg-[#0f0d1b]/90 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/40 hover:shadow-[0_14px_40px_rgba(124,58,237,0.16)] ${inDuel ? "border-amber-400/65 ring-1 ring-amber-400/35" : "border-white/[0.08]"}`}>
      <div className="relative overflow-hidden border-b border-white/[0.07]">
        <LiveSectionThumb sectionTypeId={item.category} variantId={item.variantId} themePresetId={themePresetId} config={item.def.defaultConfig as Record<string, unknown>} className="aspect-[16/10] w-full" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0f0d1b] via-[#0f0d1b]/35 to-transparent" />
        <Link href={href} aria-label={`Open ${item.label} Playground`} className="absolute inset-0 z-10" />
        <span className="pointer-events-none absolute top-2.5 left-2.5 z-20 rounded-md border border-white/10 bg-black/70 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-zinc-200 backdrop-blur-md">{item.categoryName}</span>
        <span className="pointer-events-none absolute top-2.5 right-2.5 z-20 inline-flex items-center gap-0.5 rounded-md border border-violet-400/35 bg-violet-600/85 px-2 py-0.5 text-[10px] font-semibold text-white opacity-100 backdrop-blur-md transition lg:opacity-0 lg:group-hover:opacity-100">Open<ArrowUpRight className="h-3 w-3" /></span>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-2.5 p-3">
        <div className="space-y-1.5">
          <Link href={href} className="block min-w-0">
            <h3 className="truncate text-[13px] font-semibold text-white transition group-hover:text-violet-200">{item.label}</h3>
            <p className="mt-0.5 line-clamp-1 text-[11px] text-zinc-400">{item.layoutSummary}</p>
          </Link>
          <ShowroomCardBadges item={item} />
        </div>
        <div className="flex items-center justify-between gap-1.5 border-t border-white/[0.06] pt-2">
          <button type="button" disabled={Boolean(duelDisabledReason)} title={duelDisabledReason ?? `Compare within ${item.categoryName}`} onClick={() => onToggleDuel(item)} className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition disabled:cursor-not-allowed disabled:opacity-35 ${inDuel ? "border-amber-400/50 bg-amber-500/20 text-amber-200" : "border-white/[0.08] bg-white/[0.03] text-zinc-300 hover:border-white/20 hover:text-white"}`}><Columns2 className="h-3 w-3" />{inDuel ? "Selected" : "Compare"}</button>
          <button type="button" onClick={() => onAddTray(item)} className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold transition ${inTray ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25" : "border-violet-400/35 bg-violet-600/20 text-violet-100 hover:bg-violet-600 hover:text-white"}`}>{inTray ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}{inTray ? "In Tray" : "Tray"}</button>
        </div>
      </div>
    </article>
  );
});
