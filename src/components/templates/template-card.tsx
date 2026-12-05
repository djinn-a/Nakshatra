"use client";
// Single responsibility: Editorial Template card with live Frame-0 lead cover, Preview, Use, and Delete actions.

import { Eye, Layers, Rocket, Sparkles, Trash2 } from "lucide-react";
import type { StudioTemplate } from "@/types";
import { LiveSectionThumb } from "@/components/ui/live-section-thumb";

interface Props {
  template: StudioTemplate;
  onPreview: (t: StudioTemplate) => void;
  onUse: (t: StudioTemplate) => void;
  onDelete: (t: StudioTemplate) => void;
}

export function TemplateCard({ template, onPreview, onUse, onDelete }: Props) {
  const lead = template.items[0];
  const isDark = template.themePresetId === "midnight-dark";
  return (
    <article className="ns-panel-in group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#100e1c]/85 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/40 hover:shadow-[0_18px_48px_rgba(124,58,237,0.16)]">
      <div className="relative overflow-hidden border-b border-white/[0.07] bg-[#08070f]">
        {lead ? (
          <LiveSectionThumb sectionTypeId={lead.sectionTypeId} variantId={lead.variantId} themePresetId={template.themePresetId} surface={lead.surface ?? "inherit"} className="aspect-[16/10] w-full" />
        ) : <div className="aspect-[16/10] w-full bg-white/[0.03]" />}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#100e1c] via-[#100e1c]/40 to-transparent" />
        <span className={`absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider backdrop-blur-md ${template.isBuiltIn ? "border-amber-400/35 bg-amber-500/20 text-amber-200" : "border-violet-400/35 bg-violet-600/25 text-violet-100"}`}>{template.isBuiltIn && <Sparkles className="h-2.5 w-2.5" />}{template.isBuiltIn ? "Built-in" : "Custom"}</span>
        <span className="absolute top-2.5 right-2.5 rounded-md border border-white/10 bg-black/70 px-1.5 py-0.5 text-[10px] font-medium text-zinc-300 backdrop-blur-md">{isDark ? "Dark" : "Light"}</span>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-3 p-3.5">
        <div>
          <h3 className="truncate text-sm font-semibold text-white">{template.name}</h3>
          <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-zinc-400">{template.description || `${template.items.length}-section composition template`}</p>
        </div>
        <div className="flex items-center justify-between gap-1.5 border-t border-white/[0.06] pt-2.5">
          <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400"><Layers className="h-3 w-3 text-violet-300" />{template.items.length} sections</span>
          <div className="flex items-center gap-1">
            {!template.isBuiltIn && <button type="button" onClick={() => onDelete(template)} title="Delete template" className="rounded-lg p-1.5 text-zinc-400 hover:bg-rose-500/15 hover:text-rose-300"><Trash2 className="h-3.5 w-3.5" /></button>}
            <button type="button" onClick={() => onPreview(template)} className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] text-zinc-200 hover:text-white"><Eye className="h-3 w-3" />Preview</button>
            <button type="button" onClick={() => onUse(template)} className="inline-flex items-center gap-1 rounded-lg bg-violet-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-violet-500"><Rocket className="h-3 w-3" />Use</button>
          </div>
        </div>
      </div>
    </article>
  );
}

