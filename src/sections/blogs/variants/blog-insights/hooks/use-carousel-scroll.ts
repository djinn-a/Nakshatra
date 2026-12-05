"use client";
// Single responsibility: rAF-coalesced horizontal carousel scroll boundary tracker & controls.
import { useCallback, useEffect, useRef, useState } from "react";
import { resolveCardStepPx } from "../constants/carousel-step";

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
    ro.observe(el);
    const mo = new MutationObserver(schedule);
    mo.observe(el, { childList: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      el.removeEventListener("scroll", schedule);
      ro.disconnect();
      mo.disconnect();
    };
  }, [updateLimits]);

  const scrollByStep = useCallback((sign: 1 | -1) => {
    if (ref.current) ref.current.scrollBy({ left: sign * resolveCardStepPx(ref.current), behavior: "smooth" });
  }, []);
  const resetScroll = useCallback(() => {
    if (ref.current) { ref.current.scrollTo({ left: 0, behavior: "instant" }); updateLimits(); }
  }, [updateLimits]);

  return { ref, canScrollPrev, canScrollNext, scrollPrev: () => scrollByStep(-1), scrollNext: () => scrollByStep(1), resetScroll };
}
