"use client";

import { useState } from "react";
import { Check, Copy, PlugZap } from "lucide-react";
import { copyText } from "@/lib/client/copy-to-clipboard";

export function HandoffMcpTab({ prompt }: { prompt: string }) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    if (await copyText(prompt)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-violet-500/25 bg-violet-500/10 px-3 py-2 text-[11px] text-violet-200">
        <span className="inline-flex items-center gap-1.5"><PlugZap className="h-3.5 w-3.5 text-violet-300" />Ultra-short prompt ({prompt.length} chars) — your AI pulls exact code directly via <code>/api/mcp</code>.</span>
        <button type="button" onClick={() => void onCopy()} className="inline-flex items-center gap-1 rounded-lg bg-violet-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-violet-500">
          {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied!" : "Copy MCP Prompt"}
        </button>
      </div>
      <pre className="overflow-auto rounded-lg border border-zinc-800 bg-zinc-950 p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-zinc-200">{prompt}</pre>
    </div>
  );
}
