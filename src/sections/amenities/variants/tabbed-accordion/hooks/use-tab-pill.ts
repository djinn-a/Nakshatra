"use client";
// Single responsibility: Synchronous sliding pill geometry measurement (eliminates 1-frame active text flash).

import { type RefObject, useCallback, useLayoutEffect, useState } from "react";

export interface PillMetrics {
  left: number;
  width: number;
  ready: boolean;
}

export function useTabPill(containerRef: RefObject<HTMLDivElement | null>, activeId: string, count: number): PillMetrics {
  const [pill, setPill] = useState<PillMetrics>({ left: 0, width: 0, ready: false });

  const measure = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const btn = el.querySelector<HTMLButtonElement>(`[data-tab-id="${CSS.escape(activeId)}"]`);
    if (!btn) return;
    setPill({ left: btn.offsetLeft, width: btn.offsetWidth, ready: true });
  }, [containerRef, activeId]);

  useLayoutEffect(() => {
    measure();
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure, containerRef, count]);

  return pill;
}
