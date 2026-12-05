"use client";

import Link from "next/link";
import { FolderKanban, Layers, LayoutTemplate, Settings } from "lucide-react";
import type { NavActiveKey } from "./app-nav-rail";

interface Props {
  active: NavActiveKey;
  onSettingsClick?: () => void;
}

export function MobileBottomNav({ active, onSettingsClick }: Props) {
  const cls = (on: boolean) =>
    `flex flex-1 flex-col items-center justify-center gap-0.5 py-1.5 text-[10px] font-medium transition ${
      on ? "text-violet-300" : "text-zinc-400 active:text-white"
    }`;

  return (
    <nav aria-label="Mobile navigation" className="relative z-30 shrink-0 border-t border-white/[0.08] bg-[#090812]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl sm:hidden">
      <div className="flex h-14 items-center justify-around px-1">
        <Link href="/" className={cls(active === "projects")}><FolderKanban className="h-4.5 w-4.5" /><span>Projects</span></Link>
        <Link href="/library" className={cls(active === "library")}><Layers className="h-4.5 w-4.5" /><span>Library</span></Link>
        <Link href="/templates" className={cls(active === "templates")}><LayoutTemplate className="h-4.5 w-4.5" /><span>Templates</span></Link>
        <button type="button" onClick={onSettingsClick} className={cls(active === "settings")}><Settings className="h-4.5 w-4.5" /><span>Settings</span></button>
      </div>
    </nav>
  );
}
