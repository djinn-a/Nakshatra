"use client";

import Link from "next/link";
import { FolderKanban, Layers, LayoutTemplate, PanelLeftClose, PanelLeftOpen, Settings } from "lucide-react";
import { NavRailFooter } from "./nav-rail-footer";

export type NavActiveKey = "projects" | "library" | "templates" | "settings";

interface Props {
  active: NavActiveKey;
  collapsed: boolean;
  userEmail: string;
  onToggleCollapse: () => void;
  onSettingsClick?: () => void;
}

export function AppNavRail(p: Props) {
  const itemCls = (isActive: boolean) =>
    `group flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-medium transition-all duration-200 ${
      isActive
        ? "bg-gradient-to-r from-violet-600/90 to-indigo-600/80 text-white shadow-[0_0_20px_rgba(124,58,237,0.3)]"
        : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
    } ${p.collapsed ? "justify-center px-0" : ""}`;

  return (
    <aside className={`relative z-10 flex h-full shrink-0 flex-col border-r border-white/[0.08] bg-[#090812]/90 transition-[width] duration-200 ease-out ${p.collapsed ? "w-16" : "w-52"}`}>
      <div className={`flex items-center px-2.5 pt-3 pb-1 ${p.collapsed ? "justify-center" : "justify-between"}`}>
        {!p.collapsed && <span className="px-1.5 text-[10px] font-semibold uppercase tracking-widest text-zinc-500">Workspace</span>}
        <button type="button" onClick={p.onToggleCollapse} title={p.collapsed ? "Expand rail" : "Collapse rail"} className="rounded-lg p-1.5 text-zinc-500 transition hover:bg-white/[0.05] hover:text-zinc-200">
          {p.collapsed ? <PanelLeftOpen className="h-3.5 w-3.5" /> : <PanelLeftClose className="h-3.5 w-3.5" />}
        </button>
      </div>
      <nav className="space-y-1 p-2">
        <Link href="/" prefetch className={itemCls(p.active === "projects")} title="Projects"><FolderKanban className="h-4 w-4 shrink-0" />{!p.collapsed && <span>Projects</span>}</Link>
        <Link href="/library" prefetch className={itemCls(p.active === "library")} title="Library"><Layers className="h-4 w-4 shrink-0" />{!p.collapsed && <span>Library</span>}</Link>
        <Link href="/templates" prefetch className={itemCls(p.active === "templates")} title="Templates"><LayoutTemplate className="h-4 w-4 shrink-0" />{!p.collapsed && <span>Templates</span>}</Link>
        <button type="button" onClick={p.onSettingsClick} className={itemCls(p.active === "settings")} title="Settings"><Settings className="h-4 w-4 shrink-0" />{!p.collapsed && <span>Settings</span>}</button>
      </nav>
      <NavRailFooter collapsed={p.collapsed} userEmail={p.userEmail} />
    </aside>
  );
}
