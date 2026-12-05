"use client";

import type { SurfaceVariant } from "@/types";

const SURFACES: readonly SurfaceVariant[] = ["inherit", "light", "dark", "accent"];

export function SurfaceSelector({ value, onChange }: { value: SurfaceVariant; onChange: (s: SurfaceVariant) => void }) {
  return (
    <div>
      <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">Surface Override</div>
      <div className="mt-1.5 grid grid-cols-4 gap-1">
        {SURFACES.map((s) => (
          <button
            key={s} type="button" onClick={() => onChange(s)}
            className={`rounded-lg border py-1.5 text-[11px] font-medium capitalize transition ${
              value === s ? "border-violet-400/60 bg-violet-600 text-white shadow-[0_0_12px_rgba(124,58,237,0.35)]" : "border-white/[0.08] bg-white/[0.03] text-zinc-400 hover:text-white"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
