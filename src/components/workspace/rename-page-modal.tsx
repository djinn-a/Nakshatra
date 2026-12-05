"use client";

import { useState } from "react";
import type { PageSummary } from "@/types";

interface RenamePageModalProps {
  page: PageSummary;
  onClose: () => void;
  onRename: (pageId: string, name: string) => Promise<void>;
}

export function RenamePageModal({ page, onClose, onRename }: RenamePageModalProps) {
  const [name, setName] = useState(page.name);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || busy) return;
    setBusy(true);
    try { await onRename(page.id, name.trim()); } finally { setBusy(false); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
        <h2 className="text-base font-semibold text-white">Rename Page</h2>
        <input value={name} onChange={(e) => setName(e.target.value)} autoFocus required className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500" />
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded-lg border border-zinc-700 px-3 py-1.5 text-xs text-zinc-300">Cancel</button>
          <button type="submit" disabled={busy || !name.trim()} className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50">{busy ? "Saving..." : "Save"}</button>
        </div>
      </form>
    </div>
  );
}
