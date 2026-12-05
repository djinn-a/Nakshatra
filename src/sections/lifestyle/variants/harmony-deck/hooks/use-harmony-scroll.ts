"use client";
// Single responsibility: Drives zero-re-render rAF scroll updates using live viewport geometry and static-preview lock.

import { useEffect, type RefObject } from "react";
import { applyHarmonyDomFrame } from "./harmony-motion";

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const EVENTS = ["scroll", "lenis-scroll", "resize", "lenis-resize"] as const;

export function useHarmonyScroll(sectionRef: RefObject<HTMLElement | null>, totalCards: number): void {
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const deskMq = window.matchMedia("(min-width: 1024px)");
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const totalSteps = Math.max(1, totalCards - 1);
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const isStatic = Boolean(el.closest('[data-static-preview="true"]'));
      const isMobile = !deskMq.matches;
      const rect = el.getBoundingClientRect();
      const sticky = el.querySelector<HTMLElement>(isMobile ? "[data-hd-mobile]" : "[data-hd-desktop]");
      const vh = sticky?.offsetHeight || window.innerHeight || 900;
      const maxScroll = Math.max(1, rect.height - vh);
      const p = isStatic || reduceMq.matches ? 0 : clamp(-rect.top / maxScroll, 0, 1);
      applyHarmonyDomFrame(el, p * totalSteps, isMobile);
    };

    const schedule = () => { if (!rafId) rafId = window.requestAnimationFrame(update); };
    const mo = new MutationObserver(schedule);
    mo.observe(el.closest("main") ?? document.body, { attributes: true, attributeFilter: ["data-static-preview"] });
    const ro = new ResizeObserver(schedule);
    ro.observe(el);
    deskMq.addEventListener("change", schedule);
    EVENTS.forEach((ev) => window.addEventListener(ev, schedule, { passive: true }));
    update();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      mo.disconnect();
      ro.disconnect();
      deskMq.removeEventListener("change", schedule);
      EVENTS.forEach((ev) => window.removeEventListener(ev, schedule));
    };
  }, [sectionRef, totalCards]);
}
