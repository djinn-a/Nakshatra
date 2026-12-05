"use client";
// Single responsibility: Composer modal allowing users to create a new custom Template from Library sections.
import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Plus, Trash2, X } from "lucide-react";
import type { PagePresetItem, StudioTemplate, ThemePresetId } from "@/types";
import { StudioSelect, type SelectOption } from "@/components/ui/studio-select";
import { createTemplateApi } from "@/lib/client/templates-api";
import { getLibraryCatalog } from "@/lib/library";

interface Props { onClose: () => void; onCreated: (t: StudioTemplate) => void; }
const THEME_OPTS: readonly SelectOption<ThemePresetId>[] = [{ value: "midnight-dark", label: "Midnight Dark" }, { value: "minimal-light", label: "Minimal Light" }];

export function CreateTemplateModal({ onClose, onCreated }: Props) {
  const catalog = useMemo(() => getLibraryCatalog(), []);
  const [st, setSt] = useState({ name: "", desc: "", theme: "midnight-dark" as ThemePresetId, pickKey: catalog[0]?.key ?? "", busy: false, err: null as string | null });
  const [items, setItems] = useState<PagePresetItem[]>([]);
  if (typeof document === "undefined") return null;
  const addSection = () => { const f = catalog.find((c) => c.key === st.pickKey); if (f) setItems((p) => [...p, { sectionTypeId: f.category, variantId: f.variantId, surface: "inherit" }]); };
  const submit = async () => {
    if (!st.name.trim()) { setSt((s) => ({ ...s, err: "Enter a template name" })); return; }
    if (items.length === 0) { setSt((s) => ({ ...s, err: "Add at least 1 section" })); return; }
    setSt((s) => ({ ...s, busy: true, err: null }));
    try { onCreated(await createTemplateApi({ name: st.name.trim(), description: st.desc.trim(), themePresetId: st.theme, items })); }
    catch (e) { setSt((s) => ({ ...s, err: e instanceof Error ? e.message : "Failed to save", busy: false })); }
  };
  return createPortal(
    <div onClick={onClose} role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="ns-panel-in w-full max-w-lg space-y-4 rounded-2xl border border-white/[0.1] bg-[#0f0d1b] p-5 shadow-2xl">
        <div className="flex items-center justify-between"><h3 className="text-sm font-semibold text-white">Create Custom Template</h3><button type="button" onClick={onClose} className="rounded-lg p-1 text-zinc-400 hover:text-white"><X className="h-4 w-4" /></button></div>
        <div className="space-y-3 text-xs">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block space-y-1"><span className="text-zinc-400">Name</span><input value={st.name} onChange={(e) => setSt((s) => ({ ...s, name: e.target.value }))} placeholder="e.g. Product Launch v1" className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-white outline-none focus:border-violet-400/50" /></label>
            <div className="space-y-1"><span className="block text-zinc-400">Theme</span><StudioSelect size="md" className="w-full" value={st.theme} options={THEME_OPTS} onChange={(theme) => setSt((s) => ({ ...s, theme }))} ariaLabel="Template theme" /></div>
          </div>
          <label className="block space-y-1"><span className="text-zinc-400">Description</span><input value={st.desc} onChange={(e) => setSt((s) => ({ ...s, desc: e.target.value }))} placeholder="Short summary of when to use this template" className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-white outline-none focus:border-violet-400/50" /></label>
          <div className="space-y-1.5">
            <span className="block text-zinc-400">Sections Stack ({items.length})</span>
            <div className="flex gap-2"><StudioSelect size="md" className="min-w-0 flex-1" value={st.pickKey} options={catalog.map((c) => ({ value: c.key, label: `${c.categoryName} · ${c.label}` }))} onChange={(pickKey) => setSt((s) => ({ ...s, pickKey }))} ariaLabel="Pick section" /><button type="button" onClick={addSection} className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-white/[0.08] px-3 text-xs font-medium text-white hover:bg-violet-600"><Plus className="h-3.5 w-3.5" />Add</button></div>
            {items.length > 0 && <ul className="ns-scroll max-h-36 space-y-1 overflow-y-auto rounded-xl border border-white/[0.07] bg-black/25 p-2">{items.map((it, idx) => <li key={`${it.variantId}-${idx}`} className="flex items-center justify-between rounded-lg bg-white/[0.03] px-2.5 py-1.5 text-[11px]"><span className="truncate text-zinc-200">{idx + 1}. {it.sectionTypeId} — <span className="text-zinc-400">{it.variantId}</span></span><button type="button" onClick={() => setItems((p) => p.filter((_, i) => i !== idx))} className="text-zinc-500 hover:text-rose-300"><Trash2 className="h-3 w-3" /></button></li>)}</ul>}
          </div>
        </div>
        {st.err && <p className="text-xs text-rose-300">{st.err}</p>}
        <div className="flex justify-end gap-2"><button type="button" onClick={onClose} className="rounded-xl border border-white/10 px-3.5 py-1.5 text-xs text-zinc-300 hover:text-white">Cancel</button><button type="button" disabled={st.busy} onClick={() => void submit()} className="rounded-xl bg-violet-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50">{st.busy ? "Saving..." : "Save Template"}</button></div>
      </div>
    </div>,
    document.body,
  );
}
