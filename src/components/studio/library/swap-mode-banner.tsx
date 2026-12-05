"use client";

import { ArrowLeftRight, X } from "lucide-react";

interface Props {
  categoryName: string;
  currentVariantLabel: string;
  onExit: () => void;
}

export function SwapModeBanner({ categoryName, currentVariantLabel, onExit }: Props) {
  return (
    <div className="flex shrink-0 items-center justify-between gap-2 border-b border-violet-400/25 bg-violet-600/15 px-3 py-2">
      <div className="flex min-w-0 items-center gap-2">
        <ArrowLeftRight className="h-3.5 w-3.5 shrink-0 text-violet-300" />
        <div className="min-w-0">
          <p className="truncate text-[11px] font-semibold text-white">Swapping {categoryName}</p>
          <p className="truncate text-[10px] text-violet-200/80">Current: {currentVariantLabel}</p>
        </div>
      </div>
      <button type="button" onClick={onExit} className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-violet-400/35 bg-violet-500/20 px-2 py-1 text-[10px] font-semibold text-white transition hover:bg-violet-500/35">
        <X className="h-3 w-3" />Done
      </button>
    </div>
  );
}
