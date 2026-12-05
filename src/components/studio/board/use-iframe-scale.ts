"use client";

import { useEffect, useState, type RefObject } from "react";
import type { StudioViewport } from "../viewport-switcher";

export type CanvasZoomMode = "fit" | 0.5 | 0.75 | 1;
export interface ScaledFrameMetrics {
  virtualWidth: number; virtualHeight: number; scale: number; scaledWidth: number; scaledHeight: number;
}

const VP_MAP: Record<StudioViewport, number> = { desktop: 1440, tablet: 768, mobile: 390 };

function computeMetrics(target: number | StudioViewport, zoomMode: CanvasZoomMode, availW: number, availH: number): ScaledFrameMetrics {
  const numW = typeof target === "number" ? target : VP_MAP[target];
  const w = Math.max(360, Math.min(1440, Math.round(numW)));
  const defaultH = w >= 1200 ? 900 : w >= 768 ? 1024 : 844;
  const safeW = Math.max(240, availW);
  const safeH = Math.max(240, availH);
  if (zoomMode !== "fit") {
    return { virtualWidth: w, virtualHeight: defaultH, scale: zoomMode, scaledWidth: Math.round(w * zoomMode), scaledHeight: Math.round(defaultH * zoomMode) };
  }
  const scale = Math.min(1, safeW / w);
  if (w >= 1200) {
    const maxH = safeW < 640 ? Math.round(safeH / scale) : 960;
    const virtualHeight = Math.round(Math.max(780, Math.min(maxH, safeH / scale)));
    const fitScale = Math.min(scale, safeH / virtualHeight);
    return { virtualWidth: w, virtualHeight, scale: fitScale, scaledWidth: Math.round(w * fitScale), scaledHeight: Math.round(virtualHeight * fitScale) };
  }
  const virtualHeight = Math.max(480, Math.round(safeH / scale));
  const fitScale = Math.min(scale, safeH / virtualHeight);
  return { virtualWidth: w, virtualHeight, scale: fitScale, scaledWidth: Math.round(w * fitScale), scaledHeight: Math.round(virtualHeight * fitScale) };
}

export function useIframeScale(containerRef: RefObject<HTMLDivElement | null>, virtualWidth: number | StudioViewport, zoomMode: CanvasZoomMode = "fit"): ScaledFrameMetrics {
  const [box, setBox] = useState({ w: 920, h: 640 });
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => { if (el.clientWidth > 0 && el.clientHeight > 0) setBox({ w: el.clientWidth, h: el.clientHeight }); };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [containerRef]);
  return computeMetrics(virtualWidth, zoomMode, box.w, box.h);
}
