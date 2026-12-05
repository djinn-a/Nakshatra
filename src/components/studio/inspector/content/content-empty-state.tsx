"use client";

import { Type } from "lucide-react";

export function ContentEmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-2 px-5 py-10 text-center">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-zinc-400">
        <Type className="h-4 w-4" />
      </span>
      <p className="text-xs font-medium text-zinc-300">{message}</p>
      <p className="text-[11px] leading-relaxed text-zinc-500">
        Tip: Double-click any text on the canvas to edit inline, or select a section to edit all text slots here.
      </p>
    </div>
  );
}
