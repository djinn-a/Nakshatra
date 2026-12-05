"use client";
// Single responsibility: Modal to save the current Assemble Tray stack as a reusable custom Studio Template.
import { useState } from "react";
import { createPortal } from "react-dom";
import { BookmarkPlus, X } from "lucide-react";
import type { ThemePresetId } from "@/types";
import { StudioSelect, type SelectOption } from "@/components/ui/studio-select";
import { createTemplateApi } from "@/lib/client/templates-api";
import type { TrayItem } from "@/lib/library";

interface Props { items: readonly TrayItem[]; initialTheme: ThemePresetId; onClose: () => void; onSaved: (name: string) => void; }
const THEME_OPTS: readonly SelectOption<ThemePresetId>[] = [{ value: "midnight-dark", label: "Midnight Dark" }, { value: "minimal-light", label: "Minimal Light" }];

export function SaveTemplateModal({ items, initialTheme, onClose, onSaved }: Props) {
  const [st, setSt] = useState({ name: "My Custom Template", desc: "", theme: initialTheme, busy: false, err: null as string | null });
  if (typeof document === "undefined") return null;

  const submit = async () => {
    if (!st.name.trim()) { setSt((s) => ({ ...s, err: "Template name is required" })); return; }
    setSt((s) => ({ ...s, busy: true, err: null }));
    try {
      await createTemplateApi({
        name: st.name.trim(), description: st.desc.trim() || `${items.length}-section custom template`,
        themePresetId: st.theme, items: items.map((i) => ({ sectionTypeId: i.category, variantId: i.variantId, surface: i.surface })),
      });
      onSaved(st.name.trim());
    } catch (e) { setSt((s) => ({ ...s, err: e instanceof Error ? e.message : "Save failed", busy: false })); }
  };

  return createPortal(
    <div onClick={onClose} role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="ns-panel-in w-full max-w-md space-y-4 rounded-2xl border border-white/[0.1] bg-[#0f0d1b] p-5 shadow-2xl">
        <div className="flex items-center justify-between"><h3 className="text-sm font-semibold text-white">Save {items.length} Sections as Template</h3><button type="button" onClick={onClose} className="rounded-lg p-1 text-zinc-400 hover:text-white"><X className="h-4 w-4" /></button></div>
        <div className="space-y-3 text-xs">
          <label className="block space-y-1"><span className="text-zinc-400">Template Name</span><input value={st.name} onChange={(e) => setSt((s) => ({ ...s, name: e.target.value }))} className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-white outline-none focus:border-violet-400/50" /></label>
          <label className="block space-y-1"><span className="text-zinc-400">Description</span><input value={st.desc} onChange={(e) => setSt((s) => ({ ...s, desc: e.target.value }))} placeholder="e.g. SaaS launch funnel with pricing & FAQ" className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-white outline-none placeholder:text-zinc-600 focus:border-violet-400/50" /></label>
          <div className="space-y-1"><span className="block text-zinc-400">Default Theme</span><StudioSelect value={st.theme} options={THEME_OPTS} onChange={(theme) => setSt((s) => ({ ...s, theme }))} size="md" className="w-full" ariaLabel="Default theme" /></div>
        </div>
        {st.err && <p className="text-xs text-rose-300">{st.err}</p>}
        <div className="flex justify-end gap-2 pt-1"><button type="button" onClick={onClose} className="rounded-xl border border-white/10 px-3.5 py-1.5 text-xs text-zinc-300 hover:text-white">Cancel</button><button type="button" disabled={st.busy} onClick={() => void submit()} className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"><BookmarkPlus className="h-3.5 w-3.5" />{st.busy ? "Saving..." : "Save Template"}</button></div>
      </div>
    </div>,
    document.body,
  );
}
