"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

interface Props {
  collapsed: boolean;
  userEmail: string;
}

export function NavRailFooter({ collapsed, userEmail }: Props) {
  const name = userEmail.split("@")[0] || "Creator";
  const initials = name.slice(0, 2).toUpperCase();

  return (
    <div className="mt-auto space-y-2.5 p-2.5">
      {!collapsed && (
        <div className="relative overflow-hidden rounded-xl border border-violet-400/20 bg-gradient-to-b from-violet-950/50 to-[#0c0a16] p-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-400/30 bg-violet-500/15 text-violet-300">
            <Sparkles className="h-4 w-4" />
          </div>
          <p className="mt-2.5 text-xs font-semibold text-white">Design. Build. Ship.</p>
          <p className="mt-0.5 text-[10px] leading-relaxed text-zinc-400">Zero-drift code-first AI handoff via MCP.</p>
          <Link href="/landing" className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-violet-600 px-2.5 py-1.5 text-[11px] font-semibold text-white shadow-[0_0_16px_rgba(124,58,237,0.35)] transition hover:bg-violet-500">
            Explore Studio <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      )}
      <div className={`flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-2 ${collapsed ? "justify-center" : ""}`}>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-[11px] font-semibold text-white">
          {initials}
        </span>
        {!collapsed && (
          <div className="min-w-0 flex-1">
            <div className="truncate text-xs font-medium text-white">{name}</div>
            <div className="truncate text-[10px] text-zinc-500">{userEmail}</div>
          </div>
        )}
      </div>
    </div>
  );
}
