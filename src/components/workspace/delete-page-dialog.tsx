"use client";

import { useState } from "react";
import type { PageSummary } from "@/types";

interface DeletePageDialogProps {
  page: PageSummary;
  onClose: () => void;
  onConfirm: (pageId: string) => Promise<void>;
}

export function DeletePageDialog({ page, onClose, onConfirm }: DeletePageDialogProps) {
  const [busy, setBusy] = useState(false);

  const handleConfirm = async () => {
    setBusy(true);
    try { await onConfirm(page.id); } finally { setBusy(false); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
      <div className="w-full max-w-sm space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
        <h2 className="text-base font-semibold text-white">Delete “{page.name}”?</h2>
        <p className="text-xs text-zinc-400">This permanently removes the page composition and its visual references. This action cannot be undone.</p>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded-lg border border-zinc-700 px-3 py-1.5 text-xs text-zinc-300">Cancel</button>
          <button type="button" onClick={handleConfirm} disabled={busy} className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-500 disabled:opacity-50">{busy ? "Deleting..." : "Delete Page"}</button>
        </div>
      </div>
    </div>
  );
}
