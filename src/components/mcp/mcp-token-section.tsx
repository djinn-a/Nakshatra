"use client";

import { useState } from "react";
import { Check, Copy, KeyRound, Plus, Trash2 } from "lucide-react";
import type { AuthMode, McpTokenRecord } from "@/types";
import { copyText } from "@/lib/client/copy-to-clipboard";

interface McpTokenSectionProps {
  authMode: AuthMode; tokens: McpTokenRecord[]; createdRawToken: string | null; busy: boolean;
  onCreate: (label: string) => Promise<void>; onRevoke: (tokenId: string) => Promise<void>;
}

export function McpTokenSection({ authMode, tokens, createdRawToken, busy, onCreate, onRevoke }: McpTokenSectionProps) {
  const [label, setLabel] = useState("");
  const [copied, setCopied] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!label.trim() || busy) return;
    await onCreate(label.trim());
    setLabel("");
  };

  return (
    <section className="space-y-3 rounded-lg border border-zinc-800 bg-zinc-950/60 p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-200"><KeyRound className="h-3.5 w-3.5 text-indigo-400" />Bearer Tokens</span>
        <span className="text-[11px] text-zinc-500">{authMode === "local" ? <>Local dev default: <code className="text-zinc-300">nk_local_dev</code></> : <>Production: generate an <code className="text-zinc-300">nk_live_*</code> token</>}</span>
      </div>
      <form onSubmit={(e) => void submit(e)} className="flex gap-2">
        <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Token label (e.g. Cursor Laptop)" className="min-w-0 flex-1 rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-white outline-none focus:border-indigo-500" />
        <button type="submit" disabled={!label.trim() || busy} className="inline-flex shrink-0 items-center gap-1 rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 disabled:opacity-40"><Plus className="h-3.5 w-3.5" />Generate</button>
      </form>
      {createdRawToken && (
        <div className="flex items-center justify-between gap-2 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs">
          <div className="min-w-0"><p className="font-medium text-emerald-300">Copy now — shown once:</p><code className="block truncate text-[11px] text-emerald-100">{createdRawToken}</code></div>
          <button type="button" onClick={async () => { if (await copyText(createdRawToken)) { setCopied(true); setTimeout(() => setCopied(false), 1800); } }} className="inline-flex shrink-0 items-center gap-1 rounded bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-500">{copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}{copied ? "Copied" : "Copy"}</button>
        </div>
      )}
      <div className="max-h-36 space-y-1.5 overflow-y-auto">
        {tokens.length === 0 ? <p className="text-[11px] text-zinc-500">No personal tokens generated yet.</p> : tokens.map((t) => (
          <div key={t.id} className="flex items-center justify-between rounded-md border border-zinc-800/80 bg-zinc-900/70 px-2.5 py-1.5 text-xs">
            <div className="min-w-0"><span className="font-medium text-zinc-200">{t.label}</span><span className="ml-2 font-mono text-[11px] text-zinc-500">{t.tokenPrefix}...</span></div>
            {t.revokedAt ? <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] text-zinc-500">Revoked</span> : <button type="button" onClick={() => void onRevoke(t.id)} className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] text-rose-300 hover:bg-rose-500/15"><Trash2 className="h-3 w-3" />Revoke</button>}
          </div>
        ))}
      </div>
    </section>
  );
}
