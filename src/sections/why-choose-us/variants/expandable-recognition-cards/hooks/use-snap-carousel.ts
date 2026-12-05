"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { childLeft, getSnapMetrics, maxLeft } from "./snap-metrics";

export function useSnapCarousel(itemCount: number) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pageCount, setPageCount] = useState(1);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const sync = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const m = getSnapMetrics(el, itemCount);
    setPageCount(m.pageCount);
    setCanScrollPrev(m.canScrollPrev);
    setCanScrollNext(m.canScrollNext);
    setActiveIndex(m.closest);
  }, [itemCount]);

  const scrollToIndex = useCallback((idx: number) => {
    const el = scrollerRef.current;
    if (!el || itemCount <= 0) return;
    const m = getSnapMetrics(el, itemCount);
    const next = Math.min(m.maxIdx, Math.max(0, idx));
    const child = el.children[next] as HTMLElement | undefined;
    if (!child) return;
    const left = Math.min(childLeft(el, child), maxLeft(el));
    setActiveIndex(next);
    el.scrollTo({ left, behavior: "smooth" });
  }, [itemCount]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    sync();
    return () => ro.disconnect();
  }, [sync]);

  return {
    scrollerRef, activeIndex, pageCount, canScrollPrev, canScrollNext, scrollToIndex,
    scrollPrev: () => scrollToIndex(activeIndex - 1),
    scrollNext: () => scrollToIndex(activeIndex + 1),
    onScrollerScroll: sync,
  };
}
