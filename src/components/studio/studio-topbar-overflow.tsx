"use client";

import { useEffect, useRef, useState } from "react";
import { Moon, MoreHorizontal, Play, PlugZap, Search, Sun } from "lucide-react";

interface Props {
  isDark: boolean;
  previewFullscreen: boolean;
  onTogglePreview: () => void;
  onOpenMcp: () => void;
  onThemeToggle: () => void;
  onOpenPalette: () => void;
}

export function StudioTopbarOverflow(p: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    window.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); window.removeEventListener("keydown", onKey); };
  }, [open]);

  const run = (fn: () => void) => () => { setOpen(false); fn(); };
  const row = "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs text-zinc-200 transition hover:bg-white/[0.06] hover:text-white";

  return (
    <div ref={ref} className="relative md:hidden">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-label="More studio actions" aria-expanded={open} className="flex h-8.5 w-8.5 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.04] text-zinc-200 transition hover:border-white/20 hover:text-white">
        <MoreHorizontal className="h-4 w-4" />
      </button>
      {open && (
        <div className="ns-panel-in absolute top-10 right-0 z-50 w-44 rounded-xl border border-white/[0.12] bg-[#121022]/98 p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.85)] backdrop-blur-xl">
          <button type="button" onClick={run(p.onTogglePreview)} className={row}><Play className="h-3.5 w-3.5 text-violet-300" />{p.previewFullscreen ? "Exit Preview" : "Fullscreen Preview"}</button>
          <button type="button" onClick={run(p.onOpenPalette)} className={row}><Search className="h-3.5 w-3.5 text-zinc-400" />Search (⌘K)</button>
          <button type="button" onClick={run(p.onOpenMcp)} className={row}><PlugZap className="h-3.5 w-3.5 text-violet-400" />Connect MCP</button>
          <button type="button" onClick={run(p.onThemeToggle)} className={row}>{p.isDark ? <Sun className="h-3.5 w-3.5 text-amber-300" /> : <Moon className="h-3.5 w-3.5 text-violet-300" />}{p.isDark ? "Light Theme" : "Dark Theme"}</button>
        </div>
      )}
    </div>
  );
}
