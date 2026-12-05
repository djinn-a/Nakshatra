"use client";
// Single responsibility: Full interactive StackPreviewStage modal for previewing a Template before using it.
import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Monitor, Rocket, Smartphone, Tablet, X } from "lucide-react";
import type { PageSectionInstance, StudioTemplate } from "@/types";
import { StackPreviewStage } from "@/components/library/shared/stack-preview-stage";
import { sectionRegistry } from "@/sections";

interface Props { template: StudioTemplate; onClose: () => void; onUse: (t: StudioTemplate) => void; }

export function TemplatePreviewModal({ template, onClose, onUse }: Props) {
  const [width, setWidth] = useState(1440);
  const sections = useMemo<PageSectionInstance[]>(() => template.items.map((it, idx) => {
    const def = sectionRegistry.get(it.sectionTypeId);
    return { instanceId: `tpl-prev-${idx}`, sectionTypeId: it.sectionTypeId, variantId: it.variantId, order: idx, surface: it.surface ?? "inherit", config: { ...(def?.defaultConfig ?? {}), ...(it.configOverrides ?? {}) }, referenceUrl: null, referenceHash: null };
  }), [template]);
  if (typeof document === "undefined") return null;
  const vpBtn = (w: number) => `rounded-lg p-1.5 transition ${width === w ? "bg-violet-600 text-white" : "text-zinc-400 hover:text-white"}`;
  return createPortal(
    <div onClick={onClose} role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} className="ns-panel-in flex h-[90dvh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0b17] shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-2.5">
          <div><div className="text-xs font-semibold text-white">{template.name}</div><div className="text-[10px] text-zinc-400">{template.items.length} sections · {template.themePresetId}</div></div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5 rounded-xl border border-white/10 bg-white/[0.03] p-0.5">
              <button type="button" onClick={() => setWidth(1440)} className={vpBtn(1440)}><Monitor className="h-3.5 w-3.5" /></button>
              <button type="button" onClick={() => setWidth(768)} className={vpBtn(768)}><Tablet className="h-3.5 w-3.5" /></button>
              <button type="button" onClick={() => setWidth(390)} className={vpBtn(390)}><Smartphone className="h-3.5 w-3.5" /></button>
            </div>
            <button type="button" onClick={() => onUse(template)} className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-500"><Rocket className="h-3.5 w-3.5" />Use Template</button>
            <button type="button" onClick={onClose} className="rounded-lg p-1.5 text-zinc-400 hover:text-white"><X className="h-4 w-4" /></button>
          </div>
        </div>
        <StackPreviewStage sections={sections} themePresetId={template.themePresetId} canvasMode="interactive" virtualWidth={width} title={template.name} />
      </div>
    </div>,
    document.body,
  );
}
