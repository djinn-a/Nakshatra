"use client";
// Single responsibility: Parses numeric values from metric badges and animates the ease-out AQI purification counter.

import { useEffect, useState } from "react";

function parseMetric(label: string, fallback: number): { prefix: string; num: number; suffix: string } {
  const m = label.match(/^(.*?)(\d+)(.*)$/);
  if (!m) return { prefix: "", num: fallback, suffix: "" };
  return { prefix: m[1], num: Number(m[2]), suffix: m[3] };
}

export function useAqiCounter(urbanMetric: string, sanctuaryMetric: string, active: boolean, instant: boolean): string {
  const start = parseMetric(urbanMetric, 480);
  const end = parseMetric(sanctuaryMetric, 37);
  const [val, setVal] = useState(instant ? end.num : start.num);

  useEffect(() => {
    if (instant) {
      setVal(end.num);
      return;
    }
    if (!active) return;
    let rafId = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / 1150);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(start.num - (start.num - end.num) * eased));
      if (t < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, instant, start.num, end.num]);

  return end.prefix || end.suffix ? `${end.prefix}${val}${end.suffix}` : sanctuaryMetric;
}
