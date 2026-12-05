"use client";
// Single responsibility: Desktop 200svh scroll-stepped + native smooth click-to-jump & Mobile click-to-expand controller.

import { type RefObject, useCallback, useEffect, useRef, useState } from "react";
import { CARD_SCROLL_TARGETS } from "../constants/amenities-scroll";

export function useAmenitiesController(sectionRef: RefObject<HTMLElement | null>, itemCount: number) {
  const [activeIndex, setActiveIndex] = useState(0);
  const lockUntilRef = useRef(0);
  const maxIdx = Math.max(0, itemCount - 1);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (window.innerWidth < 1024 || performance.now() < lockUntilRef.current) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        if (scrollable <= 2) return;
        const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / scrollable));
        const nextIdx = Math.min(maxIdx, Math.floor(p * (maxIdx + 0.5)));
        setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); };
  }, [maxIdx, sectionRef]);

  const selectCard = useCallback((index: number) => {
    setActiveIndex(index);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = sectionRef.current;
    if (!el || reduced || window.innerWidth < 1024) return;
    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
    if (scrollable <= 1) return;
    lockUntilRef.current = performance.now() + 1280;
    const targetFrac = CARD_SCROLL_TARGETS[index] ?? (maxIdx > 0 ? index / maxIdx : 0);
    const targetY = el.getBoundingClientRect().top + window.scrollY + targetFrac * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }, [maxIdx, sectionRef]);

  return { activeIndex, selectCard };
}
