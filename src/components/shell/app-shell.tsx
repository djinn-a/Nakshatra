"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AppNavRail, type NavActiveKey } from "./app-nav-rail";
import { CommandPalette, type CommandItem } from "./command-palette";
import { EclipseBackdrop } from "./eclipse-backdrop";
import { MobileBottomNav } from "./mobile-bottom-nav";
import { useWorkspaceChrome } from "./workspace-chrome-context";

interface Props {
  activeNav: NavActiveKey; userEmail: string; defaultCollapsed?: boolean; hideChrome?: boolean;
  topbar: ReactNode; children: ReactNode; commands: CommandItem[];
  paletteOpen: boolean; onPaletteOpenChange: (open: boolean) => void; onSettingsClick?: () => void;
}

export function AppShell(p: Props) {
  const { inPersistentLayout } = useWorkspaceChrome();
  const [collapsed, setCollapsed] = useState(p.defaultCollapsed ?? false);
  const { paletteOpen, onPaletteOpenChange } = p;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); onPaletteOpenChange(!paletteOpen); }
      else if (e.key === "Escape" && paletteOpen) onPaletteOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paletteOpen, onPaletteOpenChange]);
  if (inPersistentLayout) {
    return (<>{!p.hideChrome && <div className="relative z-20 shrink-0">{p.topbar}</div>}<div className="flex min-h-0 min-w-0 flex-1 overflow-hidden">{p.children}</div><CommandPalette open={paletteOpen} items={p.commands} onClose={() => onPaletteOpenChange(false)} /></>);
  }
  return (
    <div className="relative flex h-dvh flex-col overflow-hidden bg-[#07060d] text-white">
      <EclipseBackdrop />
      {!p.hideChrome && <div className="relative z-20 shrink-0">{p.topbar}</div>}
      <div className="relative z-10 flex min-h-0 flex-1 overflow-hidden">
        {!p.hideChrome && <div className="hidden sm:flex"><AppNavRail active={p.activeNav} collapsed={collapsed} userEmail={p.userEmail} onToggleCollapse={() => setCollapsed((v) => !v)} onSettingsClick={p.onSettingsClick} /></div>}
        <div className="flex min-h-0 min-w-0 flex-1 overflow-hidden">{p.children}</div>
      </div>
      {!p.hideChrome && <MobileBottomNav active={p.activeNav} onSettingsClick={p.onSettingsClick} />}
      <CommandPalette open={paletteOpen} items={p.commands} onClose={() => onPaletteOpenChange(false)} />
    </div>
  );
}