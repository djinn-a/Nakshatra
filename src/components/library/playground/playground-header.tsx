"use client";
// Single responsibility: Playground topbar with back link, breadcrumb, and sibling variant switcher (StudioSelect on mobile).

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { StudioSelect } from "@/components/ui/studio-select";
import type { LibraryVariantItem } from "@/lib/library";

interface Props { entry: LibraryVariantItem; }

export function PlaygroundHeader({ entry }: Props) {
  const router = useRouter();
  return (
    <header className="flex h-14 items-center justify-between gap-2 border-b border-white/[0.08] bg-[#0a0914]/90 px-3 backdrop-blur-md sm:px-4">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <Link href="/library" className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] px-2 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-violet-400/40 hover:text-white sm:gap-1.5 sm:px-2.5">
          <ArrowLeft className="h-3.5 w-3.5" /><span className="hidden sm:inline">Library</span>
        </Link>
        <div className="min-w-0">
          <div className="flex items-center gap-1 text-xs sm:gap-1.5">
            <span className="hidden text-zinc-400 sm:inline">{entry.categoryName}</span>
            <span className="hidden text-zinc-600 sm:inline">/</span>
            <span className="truncate font-semibold text-white">{entry.label}</span>
          </div>
          <p className="hidden truncate text-[10px] text-zinc-500 sm:block">{entry.layoutSummary}</p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        {entry.def.variants.length > 1 && (
          <div className="md:hidden">
            <StudioSelect value={entry.variantId} options={entry.def.variants.map((v) => ({ value: v.id, label: v.label }))} onChange={(v) => router.push(`/library/${entry.category}/${v}`)} ariaLabel="Switch variant" className="max-w-36" />
          </div>
        )}
        <div className="hidden items-center gap-1 rounded-xl border border-white/[0.08] bg-white/[0.02] p-1 md:flex">
          {entry.def.variants.map((v) => (
            <Link key={v.id} href={`/library/${entry.category}/${v.id}`} className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${v.id === entry.variantId ? "bg-violet-600 text-white" : "text-zinc-400 hover:text-white"}`}>{v.label}</Link>
          ))}
        </div>
      </div>
    </header>
  );
}
