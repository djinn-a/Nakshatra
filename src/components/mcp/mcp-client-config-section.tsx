"use client";

import { useState } from "react";
import { Check, Copy, Plug } from "lucide-react";
import { copyText } from "@/lib/client/copy-to-clipboard";
import { buildMcpClientConfig, MCP_CLIENT_TABS, type McpClientId } from "@/lib/client/mcp-config-snippets";

interface McpClientConfigSectionProps {
  endpointUrl: string;
  tokenValue: string;
}

export function McpClientConfigSection({ endpointUrl, tokenValue }: McpClientConfigSectionProps) {
  const [client, setClient] = useState<McpClientId>("cursor");
  const [copied, setCopied] = useState(false);

  const active = MCP_CLIENT_TABS.find((t) => t.id === client) ?? MCP_CLIENT_TABS[0];
  const snippet = buildMcpClientConfig(client, endpointUrl, tokenValue);

  const onCopy = async () => {
    if (await copyText(snippet)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section className="space-y-3 rounded-lg border border-zinc-800 bg-zinc-950/60 p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-200"><Plug className="h-3.5 w-3.5 text-indigo-400" />Client Configuration</span>
        <code className="max-w-full break-all rounded bg-zinc-900 px-2 py-0.5 text-[11px] text-zinc-300">{endpointUrl}</code>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {MCP_CLIENT_TABS.map((t) => (
            <button key={t.id} type="button" onClick={() => setClient(t.id)} className={`rounded-md px-3 py-1 text-xs font-medium transition ${client === t.id ? "border border-indigo-500/40 bg-indigo-600/20 text-indigo-300" : "text-zinc-400 hover:bg-zinc-800"}`}>
              {t.label}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => void onCopy()} className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs font-medium text-zinc-200 hover:bg-zinc-800">
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied JSON" : "Copy Config"}
        </button>
      </div>
      <p className="text-[11px] text-zinc-500">Paste into <code className="text-zinc-300">{active.configPath}</code> (read-only: 5 tools, Projects + exact TSX + Tailwind).</p>
      <pre className="max-h-52 overflow-auto rounded-md border border-zinc-800 bg-zinc-950 p-3 font-mono text-[11px] leading-relaxed text-zinc-200">{snippet}</pre>
    </section>
  );
}
