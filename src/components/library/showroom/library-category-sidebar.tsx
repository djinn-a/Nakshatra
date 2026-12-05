"use client";
// Single responsibility: Dedicated vertical Category Sidebar for /library Showroom (separation of concerns).

import type { SectionCategory } from "@/types";
import { sectionRegistry } from "@/sections";

interface Props {
  active: SectionCategory | "all";
  onChange: (cat: SectionCategory | "all") => void;
}

export function LibraryCategorySidebar({ active, onChange }: Props) {
  const defs = sectionRegistry.list();
  const total = defs.reduce((n, d) => n + d.variants.length, 0);
  const rowCls = (on: boolean) =>
    `flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-xs transition ${
      on
        ? "bg-violet-600/25 font-semibold text-white ring-1 ring-violet-400/35"
        : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200"
    }`;

  return (
    <aside aria-label="Section categories" className="ns-scroll hidden h-full w-52 shrink-0 overflow-y-auto border-r border-white/[0.07] bg-[#090812]/70 p-3 lg:block">
      <div className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-widest text-zinc-500">Categories</div>
      <div className="space-y-0.5">
        <button type="button" onClick={() => onChange("all")} className={rowCls(active === "all")}>
          <span className="truncate">All Sections</span>
          <span className="rounded-md bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-zinc-300">{total}</span>
        </button>
        {defs.map((d) => (
          <button key={d.id} type="button" onClick={() => onChange(d.id)} className={rowCls(active === d.id)}>
            <span className="truncate">{d.name}</span>
            <span className="font-mono text-[10px] opacity-65">{d.variants.length}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}

