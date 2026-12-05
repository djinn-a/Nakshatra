"use client";

import { useRouter } from "next/navigation";
import { Download, Moon, PanelLeft, PanelRight, Play, PlugZap, Search, Sun } from "lucide-react";
import type { PageSummary, ThemePresetId } from "@/types";
import { BrandMark } from "@/components/shell/brand-mark";
import { StudioSelect } from "@/components/ui/studio-select";
import { StudioTopbarOverflow } from "./studio-topbar-overflow";

interface Props {
  pageId: string; siblingPages: PageSummary[]; pageName: string; version: number;
  themePresetId: ThemePresetId; previewFullscreen: boolean; activeDrawer: "none" | "library" | "inspector";
  onToggleDrawer: (drawer: "library" | "inspector") => void;
  onThemeToggle: () => void; onTogglePreview: () => void;
  onOpenPalette: () => void; onOpenHandoff: () => void; onOpenMcp: () => void;
}

export function StudioTopbar(p: Props) {
  const router = useRouter();
  const isDark = p.themePresetId === "midnight-dark";
  const drawerBtn = (active: boolean) => `flex h-8.5 w-8.5 items-center justify-center rounded-xl border transition xl:hidden ${active ? "border-violet-400/50 bg-violet-500/20 text-white" : "border-white/[0.09] bg-white/[0.04] text-zinc-300 hover:border-white/20 hover:text-white"}`;

  return (
    <header className="ns-glass flex h-14 shrink-0 items-center justify-between gap-2 border-b px-3 sm:gap-3 sm:px-4">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <button type="button" onClick={() => p.onToggleDrawer("library")} title="Toggle Sections Library" aria-label="Toggle Sections Library" className={drawerBtn(p.activeDrawer === "library")}><PanelLeft className="h-4 w-4" /></button>
        <BrandMark hideWordmarkMobile />
        <span className="hidden h-4 w-px bg-white/10 sm:block" />
        {p.siblingPages.length > 1 ? (
          <StudioSelect ariaLabel="Switch page" value={p.pageId} options={p.siblingPages.map((pg) => ({ value: pg.id, label: pg.name, hint: `${pg.sectionCount}s` }))} onChange={(id) => router.push(`/pages/${id}`)} className="max-w-36 sm:max-w-44" />
        ) : <span className="max-w-28 truncate text-xs font-medium text-zinc-200 sm:max-w-36">{p.pageName}</span>}
        <span className="hidden rounded-md border border-white/[0.07] bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 md:inline">v{p.version}</span>
      </div>
      <button type="button" onClick={p.onOpenPalette} className="hidden h-9 w-52 items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 text-xs text-zinc-400 transition hover:border-violet-400/35 hover:text-zinc-200 lg:flex xl:w-72">
        <span className="inline-flex items-center gap-2 truncate"><Search className="h-3.5 w-3.5 shrink-0 text-zinc-500" />Search sections, pages...</span>
        <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] text-zinc-400">⌘K</kbd>
      </button>
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <button type="button" onClick={p.onTogglePreview} title="Preview" aria-label="Preview" className={`hidden h-8.5 items-center gap-1.5 rounded-xl border px-3 text-xs font-medium transition md:inline-flex ${p.previewFullscreen ? "border-violet-400/50 bg-violet-500/20 text-white" : "border-white/[0.09] bg-white/[0.04] text-zinc-200 hover:border-white/20 hover:bg-white/[0.08]"}`}><Play className="h-3 w-3" /><span>Preview</span></button>
        <button type="button" onClick={p.onOpenHandoff} title="Export" aria-label="Export" className="inline-flex h-8.5 items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-2.5 text-xs font-semibold text-white shadow-[0_0_22px_rgba(124,58,237,0.4)] transition hover:brightness-110 md:px-3.5"><Download className="h-3.5 w-3.5" /><span className="hidden sm:inline">Export</span></button>
        <button type="button" onClick={p.onOpenMcp} title="MCP" aria-label="MCP" className="hidden h-8.5 items-center gap-1.5 rounded-xl border border-white/[0.09] bg-white/[0.04] px-3 text-xs font-medium text-zinc-200 transition hover:border-violet-400/35 hover:bg-white/[0.08] md:inline-flex"><PlugZap className="h-3.5 w-3.5 text-violet-400" /><span>MCP</span></button>
        <button type="button" onClick={p.onThemeToggle} title={isDark ? "Switch to Light Theme" : "Switch to Dark Theme"} aria-label="Toggle canvas theme" className="hidden h-8.5 w-8.5 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.04] text-zinc-300 transition hover:border-violet-400/35 hover:text-white md:flex">{isDark ? <Moon className="h-3.5 w-3.5 text-violet-300" /> : <Sun className="h-3.5 w-3.5 text-amber-300" />}</button>
        <StudioTopbarOverflow isDark={isDark} previewFullscreen={p.previewFullscreen} onTogglePreview={p.onTogglePreview} onOpenMcp={p.onOpenMcp} onThemeToggle={p.onThemeToggle} onOpenPalette={p.onOpenPalette} />
        <button type="button" onClick={() => p.onToggleDrawer("inspector")} title="Toggle Inspector" aria-label="Toggle Inspector" className={drawerBtn(p.activeDrawer === "inspector")}><PanelRight className="h-4 w-4" /></button>
      </div>
    </header>
  );
}
