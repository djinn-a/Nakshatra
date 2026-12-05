"use client";

import { useState } from "react";
import { FileCode2, PlugZap, Trash2 } from "lucide-react";
import type { Page } from "@/types";

interface Props {
  page: Page;
  deleting: boolean;
  onOpenHandoff: () => void;
  onOpenMcp: () => void;
  onDeletePage: () => void;
}

export function PageSettingsTab({ page, deleting, onOpenHandoff, onOpenMcp, onDeletePage }: Props) {
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="ns-panel-in ns-scroll flex-1 space-y-5 overflow-y-auto p-3.5">
      <section className="space-y-2 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
        <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Composition Metadata</div>
        <div className="flex justify-between text-xs"><span className="text-zinc-400">Version</span><span className="font-mono text-white">v{page.version}</span></div>
        <div className="flex justify-between text-xs"><span className="text-zinc-400">Sections</span><span className="font-mono text-white">{page.sections.length}</span></div>
        <div className="flex justify-between gap-2 text-xs"><span className="text-zinc-400">Hash</span><span className="truncate font-mono text-[10px] text-violet-300">{page.compositionHash.slice(0, 14)}…</span></div>
      </section>
      <section className="space-y-2">
        <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">AI Handoff</div>
        <button type="button" onClick={onOpenHandoff} className="flex w-full items-center gap-2 rounded-xl border border-violet-400/25 bg-violet-500/12 px-3 py-2 text-xs font-medium text-violet-200 transition hover:bg-violet-500/20"><FileCode2 className="h-3.5 w-3.5" />Export Page Handoff</button>
        <button type="button" onClick={onOpenMcp} className="flex w-full items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs font-medium text-zinc-200 transition hover:border-violet-400/35"><PlugZap className="h-3.5 w-3.5 text-violet-400" />Connect MCP Server</button>
      </section>
      <section className="border-t border-white/[0.07] pt-4">
        <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-red-400/80">Danger Zone</div>
        {confirming ? (
          <div className="space-y-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3">
            <p className="text-[11px] text-red-200">Delete &ldquo;{page.name}&rdquo; permanently?</p>
            <div className="flex gap-2">
              <button type="button" disabled={deleting} onClick={onDeletePage} className="flex-1 rounded-lg bg-red-600 py-1.5 text-[11px] font-semibold text-white hover:bg-red-500 disabled:opacity-50">{deleting ? "Deleting..." : "Confirm"}</button>
              <button type="button" onClick={() => setConfirming(false)} className="flex-1 rounded-lg border border-white/10 py-1.5 text-[11px] text-zinc-300 hover:bg-white/5">Cancel</button>
            </div>
          </div>
        ) : (
          <button type="button" onClick={() => setConfirming(true)} className="flex w-full items-center gap-2 rounded-xl border border-red-500/25 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-300 transition hover:bg-red-500/20"><Trash2 className="h-3.5 w-3.5" />Delete Page</button>
        )}
      </section>
    </div>
  );
}
