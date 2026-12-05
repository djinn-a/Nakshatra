"use client";

import Link from "next/link";
import { ArrowUpRight, Copy, Layers, Pencil, Trash2 } from "lucide-react";
import type { PageSummary } from "@/types";
import { PageMiniPreview } from "./page-mini-preview";

interface PageCardProps {
  page: PageSummary;
  onRename: (page: PageSummary) => void;
  onDuplicate: (page: PageSummary) => void;
  onDelete: (page: PageSummary) => void;
}

export function PageCard({ page, onRename, onDuplicate, onDelete }: PageCardProps) {
  const isDark = page.themePresetId === "midnight-dark";
  const href = `/pages/${page.id}`;
  return (
    <article className="ns-panel-in group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#100e1c]/85 p-3 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/40 hover:shadow-[0_18px_48px_rgba(124,58,237,0.16)]">
      <div className="relative">
        <PageMiniPreview page={page} />
        <Link href={href} aria-label={`Open ${page.name} in Studio`} className="absolute inset-0 z-10" />
        <span className="pointer-events-none absolute top-7 right-2.5 z-20 inline-flex items-center gap-1 rounded-lg border border-violet-400/35 bg-violet-600/90 px-2 py-0.5 text-[10px] font-semibold text-white opacity-0 shadow-lg backdrop-blur-md transition group-hover:opacity-100">Studio<ArrowUpRight className="h-3 w-3" /></span>
      </div>
      <Link href={href} className="mt-3 flex items-start justify-between gap-2 px-1">
        <h2 className="truncate text-sm font-semibold text-white transition-colors group-hover:text-violet-200">{page.name}</h2>
        <span className={`shrink-0 rounded-md border px-1.5 py-0.5 text-[10px] font-medium ${isDark ? "border-violet-400/25 bg-violet-500/10 text-violet-200" : "border-amber-400/25 bg-amber-500/10 text-amber-200"}`}>{isDark ? "Dark" : "Light"}</span>
      </Link>
      <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] px-1 pt-2.5 text-[11px] text-zinc-400">
        <span className="inline-flex items-center gap-1"><Layers className="h-3 w-3 text-violet-300" />{page.sectionCount} {page.sectionCount === 1 ? "section" : "sections"}</span>
        <div className="flex items-center gap-0.5">
          <button type="button" onClick={() => onRename(page)} title="Rename" className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/[0.06] hover:text-white"><Pencil className="h-3.5 w-3.5" /></button>
          <button type="button" onClick={() => onDuplicate(page)} title="Duplicate" className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/[0.06] hover:text-white"><Copy className="h-3.5 w-3.5" /></button>
          <button type="button" onClick={() => onDelete(page)} title="Delete" className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-red-500/15 hover:text-red-400"><Trash2 className="h-3.5 w-3.5" /></button>
        </div>
      </div>
    </article>
  );
}