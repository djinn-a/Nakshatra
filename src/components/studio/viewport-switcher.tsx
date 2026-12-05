"use client";

import { Monitor, Smartphone, Tablet } from "lucide-react";

export type StudioViewport = "desktop" | "tablet" | "mobile";

const OPTIONS: { id: StudioViewport; label: string; Icon: typeof Monitor }[] = [
  { id: "desktop", label: "Desktop", Icon: Monitor },
  { id: "tablet", label: "Tablet (768px)", Icon: Tablet },
  { id: "mobile", label: "Mobile (390px)", Icon: Smartphone },
];

export function ViewportSwitcher({ value, onChange }: { value: StudioViewport; onChange: (v: StudioViewport) => void }) {
  const idx = OPTIONS.findIndex((o) => o.id === value);

  return (
    <div role="group" aria-label="Viewport preview" className="relative inline-flex h-7 items-center rounded-lg border border-white/[0.08] bg-white/[0.03] p-0.5">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0.5 left-0.5 h-5.5 w-7 rounded-md bg-violet-600/85 shadow-[0_0_12px_rgba(124,58,237,0.4)] transition-transform duration-200 ease-out"
        style={{ transform: `translateX(${idx * 28}px)` }}
      />
      {OPTIONS.map(({ id, label, Icon }) => (
        <button
          key={id} type="button" title={label} aria-label={label} aria-pressed={value === id} onClick={() => onChange(id)}
          className={`relative z-10 flex h-5.5 w-7 items-center justify-center rounded-md transition-colors ${value === id ? "text-white" : "text-zinc-400 hover:text-zinc-200"}`}
        >
          <Icon className="h-3.5 w-3.5" />
        </button>
      ))}
    </div>
  );
}
