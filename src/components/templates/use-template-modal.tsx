"use client";
// Single responsibility: Modal to instantiate a StudioTemplate as a new Page inside a chosen Project.

import { useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Rocket, X } from "lucide-react";
import type { ProjectSummary, StudioTemplate } from "@/types";
import { StudioSelect } from "@/components/ui/studio-select";
import { createPageApi } from "@/lib/client/pages-api";
import { instantiatePreset } from "@/lib/presets";
import { sectionRegistry } from "@/sections";

interface Props { template: StudioTemplate; projects: ProjectSummary[]; onClose: () => void; }

export function UseTemplateModal({ template, projects, onClose }: Props) {
  const router = useRouter();
  const [projectId, setProjectId] = useState(projects[0]?.id ?? "");
  const [name, setName] = useState(template.name);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  if (typeof document === "undefined") return null;

  const submit = async () => {
    if (!projectId) { setErr("Create a project first"); return; }
    if (!name.trim()) { setErr("Page name is required"); return; }
    setBusy(true); setErr(null);
    try {
      const instantiated = instantiatePreset(template, name.trim(), (cat) => (sectionRegistry.get(cat)?.defaultConfig ?? {}) as Record<string, unknown>);
      const page = await createPageApi({ projectId, name: name.trim(), themePresetId: template.themePresetId, sections: instantiated.sections });
      router.push(`/pages/${page.id}`);
    } catch (e) { setErr(e instanceof Error ? e.message : "Failed to create page"); setBusy(false); }
  };

  return createPortal(
    <div onClick={onClose} role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="ns-panel-in w-full max-w-md space-y-4 rounded-2xl border border-white/[0.1] bg-[#0f0d1b] p-5 shadow-2xl">
        <div className="flex items-center justify-between"><h3 className="text-sm font-semibold text-white">Use Template: {template.name}</h3><button type="button" onClick={onClose} className="rounded-lg p-1 text-zinc-400 hover:text-white"><X className="h-4 w-4" /></button></div>
        <div className="space-y-3 text-xs">
          <div className="space-y-1"><span className="block text-zinc-400">Target Project</span><StudioSelect size="md" className="w-full" value={projectId} options={projects.map((p) => ({ value: p.id, label: p.name, hint: `${p.pageCount}p` }))} onChange={setProjectId} placeholder="No projects available" disabled={projects.length === 0} ariaLabel="Target project" /></div>
          <label className="block space-y-1"><span className="text-zinc-400">New Page Name</span><input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-white outline-none focus:border-violet-400/50" /></label>
        </div>
        {err && <p className="text-xs text-rose-300">{err}</p>}
        <div className="flex justify-end gap-2 pt-1"><button type="button" onClick={onClose} className="rounded-xl border border-white/10 px-3.5 py-1.5 text-xs text-zinc-300 hover:text-white">Cancel</button><button type="button" disabled={busy || !projectId} onClick={() => void submit()} className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"><Rocket className="h-3.5 w-3.5" />{busy ? "Creating..." : "Create & Open Studio"}</button></div>
      </div>
    </div>,
    document.body,
  );
}
