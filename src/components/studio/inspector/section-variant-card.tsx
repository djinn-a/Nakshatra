"use client";

import { LayoutGrid } from "lucide-react";
import type { PageSectionInstance, SurfaceVariant } from "@/types";
import { StudioSelect } from "@/components/ui/studio-select";
import { sectionRegistry } from "@/sections";
import { SurfaceSelector } from "./surface-selector";

interface Props {
  section: PageSectionInstance;
  onUpdate: (patch: { variantId?: string; surface?: SurfaceVariant }) => void;
  onBrowseVariants?: () => void;
}

export function SectionVariantCard({ section, onUpdate, onBrowseVariants }: Props) {
  const def = sectionRegistry.get(section.sectionTypeId);
  if (!def) return null;
  const options = def.variants.map((v) => ({ value: v.id, label: v.label }));

  return (
    <div className="shrink-0 space-y-3 border-t border-white/[0.08] bg-[#0d0c19]/95 p-3.5">
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
            {def.name} Layout
            <span className="rounded bg-white/[0.06] px-1 py-0.5 font-mono text-[9px] text-zinc-400">{def.variants.length}</span>
          </span>
          {def.variants.length > 1 && onBrowseVariants && (
            <button type="button" onClick={onBrowseVariants} className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium text-violet-300 transition hover:bg-violet-500/15 hover:text-violet-200">
              <LayoutGrid className="h-3 w-3" />Browse
            </button>
          )}
        </div>
        <StudioSelect value={section.variantId} options={options} onChange={(variantId) => onUpdate({ variantId })} ariaLabel={`${def.name} layout variant`} size="md" className="w-full" />
      </div>
      <SurfaceSelector value={section.surface} onChange={(surface) => onUpdate({ surface })} />
    </div>
  );
}
