"use client";

import { AlertTriangle, CheckCircle2, Loader2, Redo2, RefreshCw, Undo2 } from "lucide-react";
import type { SaveStatus } from "@/hooks/use-single-flight-save";

interface Props {
  status: SaveStatus;
  canUndo: boolean;
  canRedo: boolean;
  onSave: () => void;
  onUndo: () => void;
  onRedo: () => void;
}

export function InspectorFooter({ status, canUndo, canRedo, onSave, onUndo, onRedo }: Props) {
  const isError = status === "error" || status === "conflict";
  const isSaved = status === "saved";
  const pillCls = isError
    ? "border-red-500/35 bg-red-500/15 text-red-300 hover:bg-red-500/25"
    : isSaved
      ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-300 hover:border-emerald-400/40"
      : "border-violet-400/30 bg-violet-500/15 text-violet-200 hover:bg-violet-500/25";

  const label = status === "saved" ? "All Changes Saved" : status === "saving" ? "Saving..." : status === "error" ? "Retry Save" : status === "conflict" ? "Version Conflict" : "Save Changes";

  return (
    <div className="flex shrink-0 items-center justify-between gap-2 border-t border-white/[0.08] bg-[#0a0914]/90 px-3 py-2.5">
      <button type="button" onClick={onSave} title="Save now (Ctrl+S)" className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${pillCls}`}>
        {status === "saving" ? <Loader2 className="h-3 w-3 animate-spin" /> : isError ? (status === "error" ? <RefreshCw className="h-3 w-3" /> : <AlertTriangle className="h-3 w-3" />) : <CheckCircle2 className="h-3 w-3" />}
        <span>{label}</span>
      </button>
      <div className="flex items-center gap-1">
        <button type="button" disabled={!canUndo} onClick={onUndo} title="Undo (Ctrl+Z)" aria-label="Undo" className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-1.5 text-zinc-300 transition hover:border-white/20 hover:text-white disabled:opacity-30"><Undo2 className="h-3.5 w-3.5" /></button>
        <button type="button" disabled={!canRedo} onClick={onRedo} title="Redo (Ctrl+Shift+Z)" aria-label="Redo" className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-1.5 text-zinc-300 transition hover:border-white/20 hover:text-white disabled:opacity-30"><Redo2 className="h-3.5 w-3.5" /></button>
      </div>
    </div>
  );
}
