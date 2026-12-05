"use client";
// Single responsibility: Reusable glassmorphic custom dropdown replacing native browser <select> elements.

import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { StudioSelectMenu, type SelectOption } from "./studio-select-menu";

export type { SelectOption };

interface Props<T extends string> {
  value: T;
  options: readonly SelectOption<T>[];
  onChange: (value: T) => void;
  prefix?: string;
  placeholder?: string;
  ariaLabel?: string;
  size?: "xs" | "sm" | "md";
  className?: string;
  disabled?: boolean;
}

const SIZE_CLS = {
  xs: "h-6.5 rounded-lg px-2 text-[10px]",
  sm: "h-7.5 rounded-xl px-2.5 text-[11px]",
  md: "h-9 rounded-xl px-3 text-xs",
} as const;

export function StudioSelect<T extends string>(p: Props<T>) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const active = p.options.find((o) => o.value === p.value);
  const size = p.size ?? "sm";

  const toggle = () => {
    if (p.disabled) return;
    if (rect) { setRect(null); return; }
    const r = btnRef.current?.getBoundingClientRect();
    if (r) setRect(r);
  };

  return (
    <>
      <button ref={btnRef} type="button" disabled={p.disabled} aria-label={p.ariaLabel} aria-expanded={Boolean(rect)} aria-haspopup="listbox" onClick={toggle} className={`inline-flex items-center justify-between gap-1.5 border border-white/[0.1] bg-[#141224]/90 font-medium text-zinc-200 outline-none transition hover:border-violet-400/45 hover:text-white focus:border-violet-400/60 disabled:cursor-not-allowed disabled:opacity-45 ${SIZE_CLS[size]} ${p.className ?? ""}`}>
        <span className="truncate">{p.prefix && <span className="text-zinc-500">{p.prefix} </span>}{active?.label ?? p.placeholder ?? "Select..."}</span>
        <ChevronDown className={`h-3 w-3 shrink-0 text-zinc-400 transition-transform duration-150 ${rect ? "rotate-180 text-violet-300" : ""}`} />
      </button>
      {rect && <StudioSelectMenu anchorRect={rect} options={p.options} value={p.value} onSelect={p.onChange} onClose={() => setRect(null)} />}
    </>
  );
}

