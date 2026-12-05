"use client";

import { useState } from "react";
import type { ProjectSummary } from "@/types";
export { CreateProjectModal } from "./create-project-modal";

export function RenameProjectModal({ project, onClose, onRename }: { project: ProjectSummary; onClose: () => void; onRename: (id: string, n: string) => Promise<void> }) {
  const [name, setName] = useState(project.name);
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={onClose}>
      <form onSubmit={(e) => { e.preventDefault(); if (name.trim()) void onRename(project.id, name.trim()); }} onClick={(e) => e.stopPropagation()} className="w-full max-w-sm space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
        <h2 className="text-sm font-semibold text-white">Rename Project</h2>
        <input value={name} onChange={(e) => setName(e.target.value)} autoFocus required className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500" />
        <div className="flex justify-end gap-2"><button type="button" onClick={onClose} className="rounded-lg border border-zinc-700 px-3 py-1.5 text-xs text-zinc-300">Cancel</button><button type="submit" className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white">Save</button></div>
      </form>
    </div>
  );
}

export function DeleteProjectDialog({ project, onClose, onConfirm }: { project: ProjectSummary; onClose: () => void; onConfirm: (id: string) => Promise<void> }) {
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-sm space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
        <h2 className="text-sm font-semibold text-white">Delete &ldquo;{project.name}&rdquo;?</h2>
        <p className="text-xs text-zinc-400">This permanently deletes the project and all {project.pageCount} page(s) inside it.</p>
        <div className="flex justify-end gap-2"><button type="button" onClick={onClose} className="rounded-lg border border-zinc-700 px-3 py-1.5 text-xs text-zinc-300">Cancel</button><button type="button" onClick={() => void onConfirm(project.id)} className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-500">Delete</button></div>
      </div>
    </div>
  );
}
