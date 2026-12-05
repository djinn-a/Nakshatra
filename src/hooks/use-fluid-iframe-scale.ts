"use client";
// Single responsibility: Auto-fit scaling metrics for any numeric virtualWidth (390px-1440px) inside an iframe host.

import { useEffect, useState, type RefObject } from "react";

export interface FluidScaleMetrics {
  readonly virtualWidth: number;
  readonly virtualHeight: number;
  readonly scale: number;
  readonly scaledWidth: number;
  readonly scaledHeight: number;
}

export function getTailwindBreakpoint(width: number): string {
  if (width >= 1400) return "2xl";
  if (width >= 1280) return "xl";
  if (width >= 1024) return "lg";
  if (width >= 768) return "md";
  if (width >= 640) return "sm";
  return "base";
}

export function useFluidIframeScale(containerRef: RefObject<HTMLDivElement | null>, virtualWidth: number): FluidScaleMetrics {
  const [box, setBox] = useState({ w: 960, h: 640 });
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      if (el.clientWidth > 0 && el.clientHeight > 0) setBox({ w: el.clientWidth, h: el.clientHeight });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [containerRef]);

  const safeW = Math.max(120, box.w - 16);
  const safeH = Math.max(120, box.h - 16);
  const w = Math.max(360, Math.min(1440, Math.round(virtualWidth)));
  const scale = Math.min(1, safeW / w);
  const minH = w < 768 ? 480 : 760;
  const virtualHeight = Math.round(Math.max(minH, Math.min(1080, safeH / scale)));
  const fitScale = Math.min(scale, safeH / virtualHeight);
  return { virtualWidth: w, virtualHeight, scale: fitScale, scaledWidth: Math.round(w * fitScale), scaledHeight: Math.round(virtualHeight * fitScale) };
}
