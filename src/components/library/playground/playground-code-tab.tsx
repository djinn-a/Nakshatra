"use client";
// Single responsibility: Full-component AI Handoff CTA + read-only source explorer backed by server-only API.

import { useState } from "react";
import { Check, FileCode2, Loader2, Sparkles } from "lucide-react";
import type { SurfaceVariant, ThemePresetId } from "@/types";
import { copyText } from "@/lib/client/copy-to-clipboard";
import type { LibraryVariantItem } from "@/lib/library";
import { useVariantHandoff } from "./use-variant-handoff";

interface Props { entry: LibraryVariantItem; theme: ThemePresetId; surface: SurfaceVariant; }

export function PlaygroundCodeTab({ entry, theme, surface }: Props) {
  const { data, loading } = useVariantHandoff(entry.category, entry.variantId, theme, surface);
  const files = data?.files ?? [];
  const [activePath, setActivePath] = useState("Usage.tsx");
  const [copied, setCopied] = useState(false);
  const current = files.find((f) => f.path === activePath) ?? files[0];

  const onCopyAi = async () => {
    if (!data) return;
    await copyText(data.markdown);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="space-y-2 border-b border-white/[0.08] p-3">
        <button type="button" disabled={!data} onClick={() => void onCopyAi()} className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-3 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(124,58,237,0.35)] transition hover:brightness-110 disabled:opacity-50">
          {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : copied ? <Check className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
          {loading ? "Preparing Handoff..." : copied ? "Copied Full-Component AI Handoff" : "Copy AI Handoff (Full Component)"}
        </button>
        <p className="text-[10px] leading-relaxed text-zinc-400">Includes complete TSX, CSS modules, theme tokens &amp; H1–H5 implementation prompt{files.length ? ` (${files.length} files)` : ""}.</p>
      </div>
      <div className="ns-scroll max-h-36 shrink-0 space-y-0.5 overflow-y-auto border-b border-white/[0.08] bg-black/25 p-2">
        {loading && files.length === 0 ? <div className="space-y-1.5 p-1"><div className="h-5 w-3/4 animate-pulse rounded bg-white/[0.05]" /><div className="h-5 w-1/2 animate-pulse rounded bg-white/[0.04]" /></div> : files.map((f) => (
          <button key={f.path} type="button" onClick={() => setActivePath(f.path)} className={`flex w-full items-center gap-1.5 rounded-lg px-2 py-1 text-left font-mono text-[11px] transition ${current?.path === f.path ? "bg-violet-600/25 text-violet-200" : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200"}`}>
            <FileCode2 className="h-3 w-3 shrink-0 opacity-75" /><span className="truncate">{f.path}</span>
          </button>
        ))}
      </div>
      <pre className="ns-scroll min-h-0 flex-1 overflow-auto bg-[#07060d] p-3 font-mono text-[11px] leading-relaxed text-zinc-300"><code>{current?.content ?? (loading ? "// Loading source..." : "")}</code></pre>
    </div>
  );
}
