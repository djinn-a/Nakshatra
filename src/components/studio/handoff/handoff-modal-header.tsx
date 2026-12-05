"use client";

import { Check, Copy, X } from "lucide-react";

interface Props {
  title: string;
  canCopy: boolean;
  copied: boolean;
  copyLabel: string;
  onCopy: () => void;
  onClose: () => void;
}

export function HandoffModalHeader(p: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3">
      <div className="min-w-0">
        <h2 className="text-sm font-semibold text-white">{p.title}</h2>
        <p className="text-[11px] text-zinc-400">Code-First Reproduction — Exact TSX + Tailwind + Theme CSS</p>
      </div>
      <div className="flex items-center gap-2">
        <button type="button" disabled={!p.canCopy} onClick={p.onCopy} className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 disabled:opacity-40">
          {p.copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {p.copied ? "Copied!" : p.copyLabel}
        </button>
        <button type="button" onClick={p.onClose} aria-label="Close" className="rounded p-1 text-zinc-400 hover:bg-zinc-800"><X className="h-4 w-4" /></button>
      </div>
    </div>
  );
}
