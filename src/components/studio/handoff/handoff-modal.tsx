"use client";

import { useEffect, useRef, useState } from "react";
import type { Page } from "@/types";
import { copyText } from "@/lib/client/copy-to-clipboard";
import type { HandoffThemeMode } from "@/lib/handoff";
import { HandoffChunksTab } from "./handoff-chunks-tab";
import { HandoffControlsBar, type HandoffTabId } from "./handoff-controls-bar";
import { HandoffMarkdownTab } from "./handoff-markdown-tab";
import { HandoffMcpTab } from "./handoff-mcp-tab";
import { HandoffModalHeader } from "./handoff-modal-header";
import { downloadHandoffFile, useHandoffModalData } from "./use-handoff-modal-data";

export type HandoffTarget = { kind: "page" } | { kind: "section"; instanceId: string };

export function HandoffModal({ page, target, onClose }: { page: Page; target: HandoffTarget | null; onClose: () => void }) {
  const [themeMode, setThemeMode] = useState<HandoffThemeMode>("adaptive");
  const [tab, setTab] = useState<HandoffTabId>("chunks");
  const [copied, setCopied] = useState(false);
  const { data, loading, error } = useHandoffModalData(page, target, themeMode);
  const lastTargetKeyRef = useRef<string | null>(null);
  const hasData = Boolean(data);

  useEffect(() => {
    if (!target) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [target, onClose]);

  useEffect(() => {
    const key = target ? (target.kind === "page" ? "page" : target.instanceId) : null;
    if (data && key !== lastTargetKeyRef.current) { lastTargetKeyRef.current = key; setTab(data.markdown.length > 18_000 ? "chunks" : "full"); }
  }, [target, data]);

  if (!target) return null;
  const onCopy = async () => { if (data && (await copyText(data.markdown))) { setCopied(true); setTimeout(() => setCopied(false), 1800); } };
  return (
    <div role="dialog" aria-modal="true" aria-label="AI Handoff" className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-2 sm:p-4" onClick={onClose}>
      <div className="max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-xl border border-zinc-800 bg-zinc-900 p-3.5 shadow-2xl sm:p-5" onClick={(e) => e.stopPropagation()}>
        <HandoffModalHeader title={target.kind === "page" ? "Page AI Prompt" : "Section AI Prompt"} canCopy={hasData} copied={copied} copyLabel="Copy Full" onCopy={() => void onCopy()} onClose={onClose} />
        {data && <HandoffControlsBar themeMode={themeMode} tab={tab} chunkCount={data.chunks.length} totalChars={data.markdown.length} onThemeMode={setThemeMode} onTab={setTab} onDownload={() => downloadHandoffFile(page.name, data.markdown)} />}
        <div className="mt-3">
          {loading ? <div className="py-16 text-center text-xs text-zinc-400">Generating Code-First AI Handoff on server...</div> : error ? <div className="py-16 text-center text-xs text-red-400">{error}</div> : !data ? <div className="py-16 text-center text-xs text-zinc-400">Add at least 1 section to generate a Code-First AI Prompt.</div> : tab === "chunks" ? <HandoffChunksTab chunks={data.chunks} /> : tab === "mcp" ? <HandoffMcpTab prompt={data.mcpPrompt} /> : <HandoffMarkdownTab markdown={data.markdown} />}
        </div>
      </div>
    </div>
  );
}
