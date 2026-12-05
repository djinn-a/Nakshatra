"use client";
// Single responsibility: Drives 120fps damped lerp + smoothstep curtain vars and static-preview mid-reveal lock.

import { useEffect, type RefObject } from "react";
import { PANORAMIC_DEFAULT_CARDS } from "../constants/panoramic.data";

const clamp01 = (v: number) => (v <= 0 ? 0 : v >= 1 ? 1 : v);
const smoothstep = (t: number) => t * t * (3 - 2 * t);
const STATIC_PROGRESS = [1, 0.55, 0, 0] as const;
const EVENTS = ["scroll", "lenis-scroll", "resize", "lenis-resize"] as const;

export function usePanoramicScroll(trackRef: RefObject<HTMLDivElement | null>): void {
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0, currentP = 0, targetP = 0;

    const applyValues = (vals: readonly number[], scale: number) => {
      vals.forEach((v, i) => track.style.setProperty(`--p${i}`, v.toFixed(4)));
      track.style.setProperty("--photo-scale", scale.toFixed(4));
    };
    const applyScroll = (p: number) => applyValues(
      PANORAMIC_DEFAULT_CARDS.map((c) => smoothstep(clamp01((p - c.scrollStart) / (c.scrollEnd - c.scrollStart)))),
      1.05 - 0.05 * clamp01(p / 0.94),
    );
    const tick = () => {
      const diff = targetP - currentP;
      currentP = Math.abs(diff) < 0.0005 ? targetP : currentP + diff * 0.16;
      applyScroll(currentP);
      rafId = currentP === targetP ? 0 : requestAnimationFrame(tick);
    };
    const sync = () => {
      if (track.closest('[data-static-preview="true"]')) { cancelAnimationFrame(rafId); rafId = 0; applyValues(STATIC_PROGRESS, 1.02); return; }
      if (reduceMq.matches) { cancelAnimationFrame(rafId); rafId = 0; applyValues([0, 0, 0, 0], 1); return; }
      const rect = track.getBoundingClientRect();
      targetP = clamp01(-rect.top / Math.max(1, rect.height - (window.innerHeight || 900)));
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    sync();
    const unbind = () => EVENTS.forEach((ev) => window.removeEventListener(ev, sync));
    const io = new IntersectionObserver(([e]) => { sync(); if (e?.isIntersecting) EVENTS.forEach((ev) => window.addEventListener(ev, sync, { passive: true })); else unbind(); }, { rootMargin: "200px 0px" });
    const mo = new MutationObserver(sync);
    const ro = new ResizeObserver(sync);
    io.observe(track); ro.observe(track); mo.observe(track.closest("main") ?? document.body, { attributes: true, attributeFilter: ["data-static-preview"] });
    return () => { cancelAnimationFrame(rafId); io.disconnect(); mo.disconnect(); ro.disconnect(); unbind(); };
  }, [trackRef]);
}
