"use client";

import { AlertTriangle } from "lucide-react";

interface ConflictBannerProps {
  serverVersion: number;
  onReload: () => void;
  onForceOverwrite: () => void;
}

export function ConflictBanner({ serverVersion, onReload, onForceOverwrite }: ConflictBannerProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs text-amber-200">
      <div className="flex items-center gap-2">
        <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
        <span>Version conflict detected — a newer version (v{serverVersion}) exists on the server.</span>
      </div>
      <div className="flex items-center gap-2">
        <button type="button" onClick={onReload} className="rounded-md border border-amber-400/40 px-2.5 py-1 font-medium text-amber-100 hover:bg-amber-500/20">Reload Server Version</button>
        <button type="button" onClick={onForceOverwrite} className="rounded-md bg-amber-500 px-2.5 py-1 font-semibold text-zinc-950 hover:bg-amber-400">Force Overwrite</button>
      </div>
    </div>
  );
}
