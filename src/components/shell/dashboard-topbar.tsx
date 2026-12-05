"use client";

import type { ReactNode } from "react";
import { PlugZap, Search } from "lucide-react";
import { BrandMark } from "./brand-mark";

interface Props {
  onOpenPalette: () => void;
  onOpenMcp: () => void;
  primaryAction: ReactNode;
}

export function DashboardTopbar({ onOpenPalette, onOpenMcp, primaryAction }: Props) {
  return (
    <header className="ns-glass flex h-14 items-center justify-between gap-2 border-b px-3 sm:gap-3 sm:px-4">
      <BrandMark hideWordmarkMobile />
      <button
        type="button"
        onClick={onOpenPalette}
        className="hidden h-9 w-64 items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 text-xs text-zinc-400 transition hover:border-violet-400/35 hover:text-zinc-200 md:flex lg:w-80"
      >
        <span className="inline-flex items-center gap-2"><Search className="h-3.5 w-3.5 text-zinc-500" />Search projects, actions...</span>
        <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] text-zinc-400">⌘K</kbd>
      </button>
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={onOpenPalette}
          aria-label="Search"
          className="flex h-8.5 w-8.5 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.04] text-zinc-300 transition hover:border-violet-400/35 hover:text-white md:hidden"
        >
          <Search className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={onOpenMcp}
          aria-label="Connect MCP"
          className="inline-flex h-8.5 items-center gap-1.5 rounded-xl border border-white/[0.09] bg-white/[0.04] px-2.5 text-xs font-medium text-zinc-200 transition hover:border-violet-400/35 hover:bg-white/[0.08] sm:px-3"
        >
          <PlugZap className="h-3.5 w-3.5 text-violet-400" /><span className="hidden sm:inline">MCP</span>
        </button>
        {primaryAction}
      </div>
    </header>
  );
}
