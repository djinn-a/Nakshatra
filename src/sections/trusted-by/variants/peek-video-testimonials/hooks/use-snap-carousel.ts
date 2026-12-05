"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { childLeft, getSnapMetrics, maxLeft } from "./snap-metrics";

export function useSnapCarousel(itemCount: number) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState({ activeIndex: 0, pageCount: 1, hasOverflow: false, canScrollPrev: false, canScrollNext: false });

  const sync = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const m = getSnapMetrics(el, itemCount);
    setState({ activeIndex: m.closest, pageCount: m.pageCount, hasOverflow: m.hasOverflow, canScrollPrev: m.canScrollPrev, canScrollNext: m.canScrollNext });
  }, [itemCount]);

  const scrollToIndex = useCallback((idx: number) => {
    const el = scrollerRef.current;
    if (!el || itemCount <= 0) return;
    const m = getSnapMetrics(el, itemCount);
    const next = Math.min(m.maxIdx, Math.max(0, idx));
    const child = el.children[next] as HTMLElement | undefined;
    if (!child) return;
    setState((s) => ({ ...s, activeIndex: next }));
    el.scrollTo({ left: Math.min(childLeft(el, child), maxLeft(el)), behavior: "smooth" });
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
    scrollerRef, ...state, scrollToIndex, onScrollerScroll: sync,
    scrollPrev: () => scrollToIndex(state.activeIndex - 1),
    scrollNext: () => scrollToIndex(state.activeIndex + 1),
  };
}
