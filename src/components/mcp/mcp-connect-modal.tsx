"use client";

import { useEffect, useState } from "react";
import { PlugZap, X } from "lucide-react";
import { useMcpTokens } from "@/hooks/use-mcp-tokens";
import { McpClientConfigSection } from "./mcp-client-config-section";
import { McpHowItWorks } from "./mcp-how-it-works";
import { McpTokenSection } from "./mcp-token-section";

export function McpConnectModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { tokens, authMode, createdRawToken, busy, error, create, revoke } = useMcpTokens(open);
  const [endpointUrl, setEndpointUrl] = useState("http://localhost:3000/api/mcp");

  useEffect(() => {
    if (!open) return;
    setEndpointUrl(`${window.location.origin}/api/mcp`);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  const fallbackToken = authMode === "local" ? "nk_local_dev" : "nk_live_GENERATE_TOKEN_ABOVE";

  return (
    <div role="dialog" aria-modal="true" aria-label="Connect MCP Server" className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-2 sm:p-4" onClick={onClose}>
      <div className="max-h-[90dvh] w-full max-w-2xl space-y-3.5 overflow-y-auto rounded-xl border border-zinc-800 bg-zinc-900 p-3.5 shadow-2xl sm:p-5" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h2 className="inline-flex items-center gap-2 text-sm font-semibold text-white"><PlugZap className="h-4 w-4 text-indigo-400" />Connect MCP Server (Read-Only)</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-md p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white"><X className="h-4 w-4" /></button>
        </div>
        {error && <div className="rounded-md border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">{error}</div>}
        <McpHowItWorks />
        <McpTokenSection authMode={authMode} tokens={tokens} createdRawToken={createdRawToken} busy={busy} onCreate={create} onRevoke={revoke} />
        <McpClientConfigSection endpointUrl={endpointUrl} tokenValue={createdRawToken ?? fallbackToken} />
      </div>
    </div>
  );
}
