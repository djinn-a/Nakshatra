"use client";

import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Plus, X } from "lucide-react";
import type { CanvasMode, PageSectionInstance, SectionDefinition, ThemePresetId } from "@/types";
import type { StudioViewport } from "../viewport-switcher";
import { PreviewModalControls } from "./preview-modal-controls";
import { PreviewModalStage } from "./preview-modal-stage";

interface Props {
  def: SectionDefinition<unknown>; initialVariantId?: string; themePresetId: ThemePresetId;
  onClose: () => void; onAdd: (variantId: string) => void;
}

export function SectionPreviewModal({ def, initialVariantId, themePresetId, onClose, onAdd }: Props) {
  const [variantId, setVariantId] = useState(initialVariantId ?? def.variants[0].id);
  const [viewport, setViewport] = useState<Exclude<StudioViewport, "tablet">>("desktop");
  const [canvasMode, setCanvasMode] = useState<CanvasMode>("compose");

  const section = useMemo<PageSectionInstance>(() => ({
    instanceId: `preview-${def.id}-${variantId}`, sectionTypeId: def.id, variantId, order: 0,
    surface: "inherit", config: def.defaultConfig as Record<string, unknown>, referenceUrl: null, referenceHash: null,
  }), [def, variantId]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2 backdrop-blur-sm sm:p-5">
      <div onClick={(e) => e.stopPropagation()} className="ns-panel-in flex h-[92dvh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0e0c18] shadow-[0_24px_90px_rgba(0,0,0,0.85)] sm:h-[88dvh]">
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] px-3.5 py-2.5 sm:px-5 sm:py-3.5">
          <div><h3 className="text-sm font-semibold text-white">{def.name} Preview</h3><p className="text-xs text-zinc-400">{def.description}</p></div>
          <button type="button" onClick={onClose} aria-label="Close preview" className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/[0.06] hover:text-white"><X className="h-4 w-4" /></button>
        </div>
        <PreviewModalControls variants={def.variants} variantId={variantId} viewport={viewport} canvasMode={canvasMode} onVariant={setVariantId} onViewport={setViewport} onMode={setCanvasMode} />
        <PreviewModalStage section={section} themePresetId={themePresetId} viewport={viewport} canvasMode={canvasMode} title={`${def.name} live preview`} />
        <div className="flex justify-end gap-2 border-t border-white/[0.08] px-5 py-3">
          <button type="button" onClick={onClose} className="rounded-xl border border-white/[0.1] px-3.5 py-1.5 text-xs text-zinc-300 transition hover:bg-white/[0.06] hover:text-white">Close</button>
          <button type="button" onClick={() => onAdd(variantId)} className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-1.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(124,58,237,0.4)] transition hover:bg-violet-500"><Plus className="h-3.5 w-3.5" />Add Variant to Page</button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
