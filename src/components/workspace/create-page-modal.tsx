"use client";

import { useState } from "react";
import type { ThemePresetId } from "@/types";
import { ThemeSwatchPicker } from "./theme-swatch-picker";

interface CreatePageModalProps {
  onClose: () => void;
  onCreate: (payload: { name: string; themePresetId: ThemePresetId; presetId?: string }) => Promise<void>;
}

export function CreatePageModal({ onClose, onCreate }: CreatePageModalProps) {
  const [name, setName] = useState("");
  const [starter, setStarter] = useState<"blank" | "saas-homepage">("saas-homepage");
  const [theme, setTheme] = useState<ThemePresetId>("minimal-light");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || busy) return;
    setBusy(true);
    try { await onCreate({ name: name.trim(), themePresetId: theme, presetId: starter === "blank" ? undefined : starter }); }
    finally { setBusy(false); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
      <form onSubmit={submit} className="w-full max-w-md space-y-5 rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
        <h2 className="text-lg font-semibold text-white">Create New Page</h2>
        <div>
          <label className="text-xs font-medium text-zinc-400">Page Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Product Launch Landing" autoFocus required className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {(["saas-homepage", "blank"] as const).map((opt) => (
            <button key={opt} type="button" onClick={() => setStarter(opt)} className={`rounded-lg border p-3 text-left text-xs ${starter === opt ? "border-indigo-500 bg-indigo-500/10 text-white" : "border-zinc-800 bg-zinc-950 text-zinc-400"}`}>
              <div className="font-semibold">{opt === "blank" ? "Blank Page" : "SaaS Homepage"}</div>
              <div className="mt-0.5 text-[11px] text-zinc-500">{opt === "blank" ? "Start from scratch" : "6 pre-composed sections"}</div>
            </button>
          ))}
        </div>
        <ThemeSwatchPicker value={theme} onChange={setTheme} />
        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="rounded-lg border border-zinc-700 px-4 py-2 text-xs text-zinc-300 hover:bg-zinc-800">Cancel</button>
          <button type="submit" disabled={busy || !name.trim()} className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 disabled:opacity-50">{busy ? "Creating..." : "Create & Open"}</button>
        </div>
      </form>
    </div>
  );
}
