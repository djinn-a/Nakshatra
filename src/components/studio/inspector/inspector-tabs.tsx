"use client";

import { PanelRightClose } from "lucide-react";

export type InspectorTabId = "page" | "layers" | "content" | "settings";

const TABS: { id: InspectorTabId; label: string }[] = [
  { id: "page", label: "Page" },
  { id: "layers", label: "Layers" },
  { id: "content", label: "Content" },
  { id: "settings", label: "Settings" },
];

export function InspectorTabs({ active, onChange, onCollapse }: { active: InspectorTabId; onChange: (t: InspectorTabId) => void; onCollapse?: () => void }) {
  const idx = TABS.findIndex((t) => t.id === active);

  return (
    <div className="flex shrink-0 items-center border-b border-white/[0.08] pr-1.5">
      <div role="tablist" className="relative grid flex-1 grid-cols-4 px-2 pt-1">
        {TABS.map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={active === t.id} onClick={() => onChange(t.id)} className={`py-2.5 text-xs font-medium transition-colors ${active === t.id ? "text-white" : "text-zinc-500 hover:text-zinc-200"}`}>
            {t.label}
          </button>
        ))}
        <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-2 h-0.5 w-[calc((100%-16px)/4)] rounded-full bg-gradient-to-r from-violet-500 to-indigo-400 shadow-[0_0_10px_rgba(124,58,237,0.7)] transition-transform duration-200 ease-out" style={{ transform: `translateX(${idx * 100}%)` }} />
      </div>
      {onCollapse && (
        <button type="button" onClick={onCollapse} title="Collapse Inspector" aria-label="Collapse Inspector" className="hidden rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/[0.06] hover:text-white xl:inline-flex">
          <PanelRightClose className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
