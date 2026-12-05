"use client";
// Single responsibility: Individual contender pane inside the Same-Category Compare Modal.

import { useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { CanvasMode, PageSectionInstance, SurfaceVariant, ThemePresetId } from "@/types";
import type { LibraryVariantItem } from "@/lib/library";
import { StackPreviewStage } from "../shared/stack-preview-stage";

interface Props {
  variant: LibraryVariantItem; theme: ThemePresetId; surface: SurfaceVariant;
  mode: CanvasMode; width: number; onPickWinner: (v: LibraryVariantItem) => void;
}

export function DuelPane({ variant, theme, surface, mode, width, onPickWinner }: Props) {
  const stack = useMemo<PageSectionInstance[]>(() => [{
    instanceId: `duel-${variant.key}`, sectionTypeId: variant.category, variantId: variant.variantId,
    order: 0, surface, config: variant.def.defaultConfig as Record<string, unknown>, referenceUrl: null, referenceHash: null,
  }], [variant, surface]);

  return (
    <div className="flex min-h-0 flex-col">
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] bg-white/[0.02] px-4 py-2">
        <div className="min-w-0">
          <div className="truncate text-xs font-semibold text-white">{variant.label}</div>
          <div className="truncate text-[10px] text-zinc-400">{variant.layoutSummary}</div>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <Link href={`/library/${variant.category}/${variant.variantId}`} className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2 py-1 text-[11px] text-zinc-300 hover:text-white"><span className="hidden sm:inline">Playground</span><ArrowUpRight className="h-3 w-3" /></Link>
          <button type="button" onClick={() => onPickWinner(variant)} className="inline-flex items-center gap-1 rounded-lg bg-violet-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-violet-500"><Check className="h-3 w-3" />Choose<span className="hidden sm:inline"> for Tray</span></button>
        </div>
      </div>
      <StackPreviewStage sections={stack} themePresetId={theme} canvasMode={mode} virtualWidth={width} title={`Compare ${variant.label}`} />
    </div>
  );
}
