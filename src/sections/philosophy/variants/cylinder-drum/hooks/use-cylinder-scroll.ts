"use client";
// Single responsibility: Subscribes to scroll/resize/lenis & static-preview toggles to drive 3D barrel & drum frames.

import { useEffect, useRef } from "react";
import { applyCylinderFrame } from "./apply-cylinder-frame";

const EVENTS = ["scroll", "lenis-scroll", "resize", "lenis-resize"] as const;

export function useCylinderScroll(itemCount: number) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const pillRefs = useRef<(HTMLDivElement | null)[]>([]);
  const spineProgressRef = useRef<HTMLDivElement | null>(null);
  const spineNodeRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const track = stageRef.current?.closest("section");
    if (!track) return;
    const mq = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const mobileMq = window.matchMedia("(max-width: 1023px)");
    const imageRefs = Array.from(track.querySelectorAll<HTMLDivElement>("[data-phil-img-index]"));
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const staticPreview = Boolean(track.closest('[data-static-preview="true"]'));
      if (!mq.matches && !staticPreview) return;
      const refs = { itemRefs: itemRefs.current, lineRefs: lineRefs.current, pillRefs: pillRefs.current, spineProgress: spineProgressRef.current, spineNodeRefs: spineNodeRefs.current, imageRefs };
      applyCylinderFrame(track, itemCount, refs, mobileMq.matches, staticPreview);
    };

    const schedule = () => { if (!rafId) rafId = window.requestAnimationFrame(update); };
    const mo = new MutationObserver(schedule);
    mo.observe(track.closest("main") ?? document.body, { attributes: true, attributeFilter: ["data-static-preview"] });
    update();
    EVENTS.forEach((ev) => window.addEventListener(ev, schedule, { passive: true }));
    return () => {
      mo.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      EVENTS.forEach((ev) => window.removeEventListener(ev, schedule));
    };
  }, [itemCount]);

  return { stageRef, itemRefs, lineRefs, pillRefs, spineProgressRef, spineNodeRefs };
}
