"use client";
// Single responsibility: Real Frame-0 scaled preview for PageCard with studio browser chrome & empty fallback.

import { Layers } from "lucide-react";
import type { PageSummary } from "@/types";
import { LiveSectionThumb } from "@/components/ui/live-section-thumb";

export function PageMiniPreview({ page }: { page: PageSummary }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#08070f]">
      <div className="flex h-5.5 items-center justify-between border-b border-white/[0.06] bg-[#0c0a16] px-2.5">
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/10" />
        </div>
        <span className="font-mono text-[9px] text-zinc-500">v{page.version}</span>
      </div>
      {page.leadSection ? (
        <LiveSectionThumb
          sectionTypeId={page.leadSection.sectionTypeId}
          variantId={page.leadSection.variantId}
          themePresetId={page.themePresetId}
          surface={page.leadSection.surface}
          config={page.leadSection.config}
          className="aspect-[16/10] w-full"
        />
      ) : (
        <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-1.5 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.14),transparent_65%)] text-zinc-500">
          <Layers className="h-5 w-5 text-violet-400/60" />
          <span className="text-[11px]">Empty Canvas</span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#100e1c] via-[#100e1c]/35 to-transparent" />
    </div>
  );
}
