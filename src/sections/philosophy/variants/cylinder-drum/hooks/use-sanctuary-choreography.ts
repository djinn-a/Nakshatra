"use client";
// Single responsibility: Drives Sanctuary Shift mist-phrase reveal beats, sunbeam focus line, and static-preview settlement.

import { useEffect, useState, type RefObject } from "react";
import { useAqiCounter } from "./use-aqi-counter";

const BEATS_MS = [120, 440, 820, 1180, 1560, 2120, 2480, 2880, 3280] as const;

export interface SanctuaryChoreographyState {
  readonly ready: boolean; readonly visibleStep: number;
  readonly activeLine: "0" | "1" | "2" | "settled";
  readonly purified: boolean; readonly settled: boolean; readonly sanctuaryLabel: string;
}

export function useSanctuaryChoreography(
  rootRef: RefObject<HTMLDivElement | null>, urbanMetric: string, sanctuaryMetric: string,
): SanctuaryChoreographyState {
  const [inView, setInView] = useState(false);
  const [instant, setInstant] = useState(false);
  const [visibleStep, setVisibleStep] = useState(0);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const isStatic = Boolean(el.closest('[data-static-preview="true"]'));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isStatic || reduced) { setInstant(true); setInView(true); setVisibleStep(9); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, [rootRef]);

  useEffect(() => {
    if (!inView || instant) return;
    const timers = BEATS_MS.map((delay, i) => window.setTimeout(() => setVisibleStep(i + 1), delay));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [inView, instant]);

  const purified = visibleStep >= 5;
  const settled = visibleStep >= 9;
  const activeLine: "0" | "1" | "2" | "settled" = settled ? "settled" : visibleStep >= 7 ? "2" : visibleStep >= 4 ? "1" : "0";
  const sanctuaryLabel = useAqiCounter(urbanMetric, sanctuaryMetric, purified, instant);
  return { ready: inView && visibleStep >= 1, visibleStep, activeLine, purified, settled, sanctuaryLabel };
}
