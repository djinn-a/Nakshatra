"use client";

import { useState } from "react";
import { Check, ChevronDown, ChevronUp, Copy } from "lucide-react";
import { copyText } from "@/lib/client/copy-to-clipboard";
import type { HandoffChunk } from "@/lib/handoff";

export function HandoffChunksTab({ chunks }: { chunks: HandoffChunk[] }) {
  const [copiedIds, setCopiedIds] = useState<Record<string, boolean>>({});
  const [openId, setOpenId] = useState<string | null>(null);
  const onCopy = async (c: HandoffChunk) => { if (await copyText(c.markdown)) setCopiedIds((s) => ({ ...s, [c.id]: true })); };

  return (
    <div className="space-y-2.5">
      <div className="rounded-lg border border-violet-500/25 bg-violet-500/10 px-3 py-2 text-[11px] text-violet-200">
        Split into <strong>{chunks.length} chat-safe parts</strong> (~18k chars max each) — zero chat truncation. Paste Part 1 → wait for READY → paste next.
      </div>
      <div className="max-h-[52dvh] space-y-2 overflow-y-auto pr-0.5">
        {chunks.map((c) => {
          const done = Boolean(copiedIds[c.id]);
          const expanded = openId === c.id;
          return (
            <div key={c.id} className={`rounded-xl border p-3 transition ${done ? "border-emerald-500/40 bg-emerald-500/[0.06]" : "border-zinc-800 bg-zinc-950/70"}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="shrink-0 rounded-md bg-violet-600/25 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-violet-200">Part {c.index}/{c.total}</span>
                    <span className="truncate text-xs font-semibold text-white">{c.title}</span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-zinc-400">{c.summary} · {(c.chars / 1000).toFixed(1)}k chars</p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button type="button" onClick={() => setOpenId(expanded ? null : c.id)} className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 px-2 py-1 text-[11px] text-zinc-300 hover:bg-zinc-800">{expanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}Preview</button>
                  <button type="button" onClick={() => void onCopy(c)} className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold text-white transition ${done ? "bg-emerald-600 hover:bg-emerald-500" : "bg-indigo-600 hover:bg-indigo-500"}`}>{done ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}{done ? "Copied" : `Copy Part ${c.index}`}</button>
                </div>
              </div>
              {expanded && <pre className="mt-2.5 max-h-48 overflow-auto rounded-lg border border-zinc-800 bg-black/50 p-2.5 font-mono text-[11px] whitespace-pre-wrap text-zinc-300">{c.markdown}</pre>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
