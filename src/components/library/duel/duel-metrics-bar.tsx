"use client";
// Single responsibility: Real Bundle DNA metric comparison strip guiding same-category variant selection (H1-compliant).

import { useMemo } from "react";
import { CheckCircle2, Code2, Cpu, FileCode2, Sparkles, Type } from "lucide-react";
import { inspectBundleDna, type LibraryVariantItem } from "@/lib/library";

interface Props {
  pair: readonly [LibraryVariantItem, LibraryVariantItem];
}

export function DuelMetricsBar({ pair }: Props) {
  const [a, b] = pair;
  const dnaA = useMemo(() => inspectBundleDna(a.category, a.variantId), [a.category, a.variantId]);
  const dnaB = useMemo(() => inspectBundleDna(b.category, b.variantId), [b.category, b.variantId]);
  const rows = [
    { icon: Code2, label: "Code Weight", va: `${dnaA.totalLines} lines`, vb: `${dnaB.totalLines} lines`, winA: dnaA.totalLines < dnaB.totalLines, winB: dnaB.totalLines < dnaA.totalLines, note: "Lighter" },
    { icon: FileCode2, label: "Files & CSS", va: `${dnaA.fileCount} files · ${dnaA.cssModuleCount} CSS`, vb: `${dnaB.fileCount} files · ${dnaB.cssModuleCount} CSS`, winA: dnaA.fileCount < dnaB.fileCount, winB: dnaB.fileCount < dnaA.fileCount, note: "Simpler" },
    { icon: Cpu, label: "Hooks / Scroll", va: `${dnaA.hookCount} hooks${dnaA.isPureCssScroll ? " · Pure CSS" : ""}`, vb: `${dnaB.hookCount} hooks${dnaB.isPureCssScroll ? " · Pure CSS" : ""}`, winA: dnaA.isPureCssScroll && !dnaB.isPureCssScroll, winB: dnaB.isPureCssScroll && !dnaA.isPureCssScroll, note: "0-JS Scroll" },
    { icon: Sparkles, label: "Capabilities", va: a.capabilities.join(", ") || "Static", vb: b.capabilities.join(", ") || "Static", winA: false, winB: false, note: "" },
    { icon: Type, label: "Fonts", va: dnaA.fonts.join(", ") || "System / Theme", vb: dnaB.fonts.join(", ") || "System / Theme", winA: false, winB: false, note: "" },
  ];

  return (
    <div className="border-b border-white/[0.08] bg-[#0a0814]/95 px-4 py-2.5">
      <div className="grid gap-1.5 text-[11px]">
        {rows.map((r) => (
          <div key={r.label} className="grid grid-cols-[110px_1fr_1fr] items-center gap-2 rounded-lg bg-white/[0.02] px-2.5 py-1">
            <span className="inline-flex items-center gap-1.5 text-zinc-400"><r.icon className="h-3 w-3 text-violet-400" />{r.label}</span>
            <span className={`flex items-center gap-1.5 truncate ${r.winA ? "font-semibold text-emerald-300" : "text-zinc-200"}`}>{r.va}{r.winA && <span className="inline-flex items-center gap-0.5 rounded bg-emerald-500/15 px-1.5 py-0.5 text-[9px] text-emerald-300"><CheckCircle2 className="h-2.5 w-2.5" />{r.note}</span>}</span>
            <span className={`flex items-center gap-1.5 truncate ${r.winB ? "font-semibold text-emerald-300" : "text-zinc-200"}`}>{r.vb}{r.winB && <span className="inline-flex items-center gap-0.5 rounded bg-emerald-500/15 px-1.5 py-0.5 text-[9px] text-emerald-300"><CheckCircle2 className="h-2.5 w-2.5" />{r.note}</span>}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
