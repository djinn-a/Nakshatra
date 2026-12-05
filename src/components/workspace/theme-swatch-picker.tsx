"use client";

import type { ThemePresetId } from "@/types";
import { THEME_PRESETS } from "@/lib/theme";

export function ThemeSwatchPicker({ value, onChange }: { value: ThemePresetId; onChange: (id: ThemePresetId) => void }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {Object.values(THEME_PRESETS).map((p) => (
        <button
          key={p.id}
          type="button"
          onClick={() => onChange(p.id)}
          className={`rounded-lg border p-2 text-left text-xs ${value === p.id ? "border-indigo-500 bg-indigo-500/10 text-white" : "border-zinc-800 bg-zinc-950 text-zinc-400"}`}
        >
          <div className="flex gap-1">
            <span className="h-3 w-3 rounded-full border border-zinc-700" style={{ background: p.surfaces.light.bg }} />
            <span className="h-3 w-3 rounded-full" style={{ background: p.surfaces.accent.bg }} />
          </div>
          <div className="mt-1.5 truncate font-medium">{p.name}</div>
        </button>
      ))}
    </div>
  );
}
