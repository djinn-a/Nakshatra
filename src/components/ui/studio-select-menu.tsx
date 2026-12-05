"use client";
// Single responsibility: Portal dropdown menu for StudioSelect with smart positioning & active check.
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Check } from "lucide-react";

export interface SelectOption<T extends string = string> { value: T; label: string; hint?: string; }
interface Props<T extends string> { anchorRect: DOMRect; options: readonly SelectOption<T>[]; value: T; onSelect: (val: T) => void; onClose: () => void; }

export function StudioSelectMenu<T extends string>({ anchorRect, options, value, onSelect, onClose }: Props<T>) {
  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onDown = (e: MouseEvent) => { if (!menuRef.current?.contains(e.target as Node)) onClose(); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onClose);
    return () => { window.removeEventListener("mousedown", onDown); window.removeEventListener("keydown", onKey); window.removeEventListener("resize", onClose); };
  }, [onClose]);
  if (typeof document === "undefined") return null;
  const estH = Math.min(240, options.length * 34 + 12);
  const openUp = anchorRect.bottom + estH + 8 > window.innerHeight && anchorRect.top > estH;
  const top = openUp ? Math.max(8, anchorRect.top - estH - 6) : anchorRect.bottom + 6;
  const width = Math.max(anchorRect.width, 148);
  const left = Math.min(Math.max(8, anchorRect.left), window.innerWidth - width - 8);
  return createPortal(
    <div ref={menuRef} role="listbox" style={{ top, left, width }} className="ns-panel-in ns-scroll fixed z-[90] max-h-60 overflow-y-auto rounded-xl border border-white/[0.12] bg-[#121022]/98 p-1 shadow-[0_18px_50px_rgba(0,0,0,0.75)] backdrop-blur-xl">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button key={opt.value} type="button" role="option" aria-selected={active} onClick={() => { onSelect(opt.value); onClose(); }} className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition ${active ? "bg-violet-600/25 font-medium text-violet-100" : "text-zinc-300 hover:bg-white/[0.06] hover:text-white"}`}>
            <span className="truncate">{opt.label}</span>
            <span className="flex shrink-0 items-center gap-1.5">{opt.hint && <span className="text-[10px] text-zinc-500">{opt.hint}</span>}{active && <Check className="h-3.5 w-3.5 text-violet-300" />}</span>
          </button>
        );
      })}
    </div>,
    document.body,
  );
}
