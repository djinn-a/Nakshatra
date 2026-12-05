"use client";

import { useEffect, useRef } from "react";
import { RotateCcw } from "lucide-react";
import type { TextSlotDescriptor } from "@/types";

interface Props {
  slot: TextSlotDescriptor;
  value: string;
  modified: boolean;
  focused: boolean;
  onChange: (value: string) => void;
  onReset: () => void;
  onFocusSlot: () => void;
}

export function ContentSlotField({ slot, value, modified, focused, onChange, onReset, onFocusSlot }: Props) {
  const ref = useRef<HTMLInputElement & HTMLTextAreaElement>(null);

  useEffect(() => {
    if (focused && ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
      ref.current.focus();
    }
  }, [focused]);

  const cls = `w-full rounded-lg border bg-[#0f0e1c] px-2.5 py-1.5 text-xs text-zinc-100 outline-none transition placeholder:text-zinc-600 ${focused ? "border-violet-400/70 ring-1 ring-violet-500/40" : modified ? "border-violet-500/40" : "border-white/[0.08] focus:border-violet-400/60"}`;

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-2">
        <label className="flex items-center gap-1.5 truncate text-[11px] font-medium text-zinc-300">
          {modified && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />}
          <span className="truncate">{slot.label}</span>
          <span className="rounded bg-white/[0.05] px-1 py-0.5 text-[9px] uppercase tracking-wider text-zinc-500">{slot.role}</span>
        </label>
        {modified && (
          <button type="button" onClick={onReset} title="Reset to default" className="rounded p-0.5 text-zinc-500 transition hover:bg-white/[0.06] hover:text-zinc-200">
            <RotateCcw className="h-3 w-3" />
          </button>
        )}
      </div>
      {slot.multiline ? (
        <textarea ref={ref} rows={3} value={value} onFocus={onFocusSlot} onChange={(e) => onChange(e.target.value)} className={`${cls} resize-y leading-relaxed`} />
      ) : (
        <input ref={ref} type="text" value={value} onFocus={onFocusSlot} onChange={(e) => onChange(e.target.value)} className={cls} />
      )}
    </div>
  );
}
