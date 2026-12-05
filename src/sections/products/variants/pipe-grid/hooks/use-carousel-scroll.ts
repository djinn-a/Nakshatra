"use client";
// Single responsibility: Horizontal carousel scroll step calculation, limit tracking, and smooth prev/next controls.
import { useCallback, useEffect, useRef, useState } from "react";

function resolveStepPx(container: HTMLElement): number {
  const items = Array.from(container.children).filter((c): c is HTMLElement => c instanceof HTMLElement && c.offsetWidth > 0);
  if (items.length >= 2) {
    const step = items[1].offsetLeft - items[0].offsetLeft;
    if (step > 0) return step;
  }
  return container.clientWidth;
}

export function useCarouselScroll<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateLimits = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setCanScrollPrev(Math.ceil(el.scrollLeft) > 1);
    setCanScrollNext(Math.ceil(el.scrollLeft + el.clientWidth) < el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let rafId = 0;
    const schedule = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(() => { rafId = 0; updateLimits(); });
    };
    updateLimits();
    el.addEventListener("scroll", schedule, { passive: true });
    const ro = new ResizeObserver(schedule);
    const mo = new MutationObserver(schedule);
    ro.observe(el);
    mo.observe(el, { childList: true });
    return () => { if (rafId) window.cancelAnimationFrame(rafId); el.removeEventListener("scroll", schedule); ro.disconnect(); mo.disconnect(); };
  }, [updateLimits]);

  const scrollBy = useCallback((sign: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: sign * resolveStepPx(el), behavior: "smooth" });
  }, []);

  return { ref, canScrollPrev, canScrollNext, scrollPrev: () => scrollBy(-1), scrollNext: () => scrollBy(1) };
}
