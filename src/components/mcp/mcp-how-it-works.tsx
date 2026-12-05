"use client";

import { useState } from "react";
import { Check, Copy, Sparkles } from "lucide-react";
import { copyText } from "@/lib/client/copy-to-clipboard";

const SAMPLE_PROMPT =
  'Use NakshatraStudio MCP to list my projects, fetch my page handoff, and build the exact responsive TSX + Tailwind page in my repo.';

export function McpHowItWorks() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    if (await copyText(SAMPLE_PROMPT)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section className="space-y-2.5 rounded-lg border border-indigo-500/25 bg-indigo-500/5 p-3">
      <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-200">
        <Sparkles className="h-3.5 w-3.5 text-indigo-400" />How MCP Works (Zero Copy-Paste)
      </div>
      <ol className="grid gap-1.5 text-[11px] text-zinc-300 sm:grid-cols-3">
        <li className="rounded bg-zinc-950/70 p-2"><strong className="text-white">1. Connect once:</strong> Create a token below &amp; paste the JSON into Cursor, Antigravity, or Claude.</li>
        <li className="rounded bg-zinc-950/70 p-2"><strong className="text-white">2. Compose here:</strong> Build &amp; save your project pages visually in NakshatraStudio.</li>
        <li className="rounded bg-zinc-950/70 p-2"><strong className="text-white">3. Prompt your AI:</strong> Your agent pulls exact TSX + Tailwind directly via MCP into your repo.</li>
      </ol>
      <div className="flex items-center justify-between gap-2 rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-[11px] text-zinc-300">
        <span className="truncate font-mono">{SAMPLE_PROMPT}</span>
        <button type="button" onClick={() => void copy()} className="inline-flex shrink-0 items-center gap-1 rounded bg-zinc-800 px-2 py-1 text-[10px] font-medium text-white hover:bg-zinc-700">
          {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy Prompt"}
        </button>
      </div>
    </section>
  );
}
