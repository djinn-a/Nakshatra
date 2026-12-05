"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { resolveCardStepPx } from "./resolve-card-step";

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
    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(() => { rafId = 0; updateLimits(); });
    };
    updateLimits();
    el.addEventListener("scroll", scheduleUpdate, { passive: true });
    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(el);
    const mutationObserver = new MutationObserver(scheduleUpdate);
    mutationObserver.observe(el, { childList: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      el.removeEventListener("scroll", scheduleUpdate);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [updateLimits]);

  const scrollByStep = useCallback((sign: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: sign * resolveCardStepPx(el), behavior: "smooth" });
  }, []);

  const scrollPrev = useCallback(() => scrollByStep(-1), [scrollByStep]);
  const scrollNext = useCallback(() => scrollByStep(1), [scrollByStep]);
  return { ref, canScrollPrev, canScrollNext, scrollPrev, scrollNext };
}
