"use client";
import { useEffect, useMemo, useState } from "react";
import { RotateCcw, Search } from "lucide-react";
import type { PageSectionInstance, VariantTextManifest } from "@/types";
import { getVariantTextOverrides, loadVariantTextManifest } from "@/lib/text-content";
import { ContentEmptyState } from "./content-empty-state";
import { ContentSlotField } from "./content-slot-field";

interface Props {
  section: PageSectionInstance | null; focusedSlotId: string | null;
  onUpdateText: (slotId: string, value: string, defaultText: string, configKey?: string) => void;
  onResetText: (slotId?: string, configKey?: string) => void; onHighlightSlot: (slotId: string | null) => void;
}

export function ContentEditorTab({ section, focusedSlotId, onUpdateText, onResetText, onHighlightSlot }: Props) {
  const [manifest, setManifest] = useState<VariantTextManifest | null>(null);
  const [query, setQuery] = useState("");
  useEffect(() => {
    if (!section) { setManifest(null); return; }
    let ok = true;
    void loadVariantTextManifest(section.sectionTypeId, section.variantId).then((m) => { if (ok) setManifest(m); });
    return () => { ok = false; };
  }, [section?.sectionTypeId, section?.variantId]);
  const overrides = useMemo(() => (section ? getVariantTextOverrides(section.config, section.variantId) : {}), [section]);
  const slots = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (manifest?.slots ?? []).filter((s) => !q || s.label.toLowerCase().includes(q) || s.defaultText.toLowerCase().includes(q));
  }, [manifest, query]);
  if (!section) return <ContentEmptyState message="Select a section to edit its text" />;
  const modCount = Object.keys(overrides).length;
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="space-y-2 border-b border-white/[0.08] px-3 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0"><p className="truncate text-xs font-semibold text-white">{section.sectionTypeId}</p><p className="truncate font-mono text-[10px] text-zinc-500">{section.variantId} · {manifest?.slots.length ?? 0} slots</p></div>
          {modCount > 0 && <button type="button" onClick={() => onResetText()} className="inline-flex shrink-0 items-center gap-1 rounded-md border border-white/[0.1] bg-white/[0.04] px-2 py-1 text-[10px] font-medium text-zinc-300 transition hover:bg-white/[0.08] hover:text-white"><RotateCcw className="h-3 w-3" />Reset ({modCount})</button>}
        </div>
        <div className="relative"><Search className="pointer-events-none absolute top-1/2 left-2.5 h-3 w-3 -translate-y-1/2 text-zinc-500" /><input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter text slots..." className="w-full rounded-lg border border-white/[0.08] bg-[#0f0e1c] py-1.5 pr-2.5 pl-7 text-[11px] text-zinc-200 outline-none placeholder:text-zinc-600 focus:border-violet-400/60" /></div>
      </div>
      <div className="ns-scroll flex-1 space-y-3 overflow-y-auto px-3 py-3">
        {slots.length === 0 ? <ContentEmptyState message="No matching text slots found" /> : slots.map((slot) => {
          const val = overrides[slot.id] ?? (slot.configKey && typeof section.config[slot.configKey] === "string" ? String(section.config[slot.configKey]) : slot.defaultText);
          return <ContentSlotField key={slot.id} slot={slot} value={val} modified={val !== slot.defaultText} focused={focusedSlotId === slot.id} onChange={(v) => onUpdateText(slot.id, v, slot.defaultText, slot.configKey)} onReset={() => onResetText(slot.id, slot.configKey)} onFocusSlot={() => onHighlightSlot(slot.id)} />;
        })}
      </div>
    </div>
  );
}
