"use client";
// Single responsibility: 50/50 split-screen Same-Category Compare modal with real Bundle DNA metrics.
import { useState } from "react";
import { createPortal } from "react-dom";
import type { CanvasMode, SurfaceVariant, ThemePresetId } from "@/types";
import type { LibraryVariantItem } from "@/lib/library";
import { DuelMetricsBar } from "./duel-metrics-bar";
import { DuelPane } from "./duel-pane";
import { DuelToolbar } from "./duel-toolbar";

interface Props {
  pair: readonly [LibraryVariantItem, LibraryVariantItem];
  initialTheme: ThemePresetId;
  onClose: () => void;
  onPickWinner: (item: LibraryVariantItem) => void;
}

export function VariantDuelModal({ pair, initialTheme, onClose, onPickWinner }: Props) {
  const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
  const [st, setSt] = useState({ width: isMobile ? 390 : 1440, theme: initialTheme, surface: "inherit" as SurfaceVariant, mode: "interactive" as CanvasMode, metrics: !isMobile });
  if (typeof document === "undefined") return null;
  const pick = (v: LibraryVariantItem) => { onPickWinner(v); onClose(); };
  return createPortal(
    <div onClick={onClose} role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-2 backdrop-blur-sm sm:p-4">
      <div onClick={(e) => e.stopPropagation()} className="ns-panel-in flex h-[92dvh] w-full max-w-[96vw] flex-col overflow-hidden rounded-2xl border border-amber-400/25 bg-[#0d0b17] shadow-2xl">
        <DuelToolbar categoryName={pair[0].categoryName} width={st.width} theme={st.theme} surface={st.surface} mode={st.mode} showMetrics={st.metrics} onWidth={(width) => setSt((s) => ({ ...s, width }))} onTheme={() => setSt((s) => ({ ...s, theme: s.theme === "midnight-dark" ? "minimal-light" : "midnight-dark" }))} onSurface={(surface) => setSt((s) => ({ ...s, surface }))} onMode={() => setSt((s) => ({ ...s, mode: s.mode === "compose" ? "interactive" : "compose" }))} onToggleMetrics={() => setSt((s) => ({ ...s, metrics: !s.metrics }))} onClose={onClose} />
        {st.metrics && <DuelMetricsBar pair={pair} />}
        <div className="grid min-h-0 flex-1 divide-y divide-white/[0.08] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          <DuelPane variant={pair[0]} theme={st.theme} surface={st.surface} mode={st.mode} width={st.width} onPickWinner={pick} />
          <DuelPane variant={pair[1]} theme={st.theme} surface={st.surface} mode={st.mode} width={st.width} onPickWinner={pick} />
        </div>
      </div>
    </div>,
    document.body,
  );
}
