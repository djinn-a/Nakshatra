"use client";
// Single responsibility: Overflow-aware scroll-snap carousel hook with ResizeObserver sync.
import { useCallback, useEffect, useRef, useState, type UIEventHandler } from "react";
import { clamp, getChildScrollLeft, getClosestIndex, getMaxScrollIndex, getMaxScrollLeft, prefersReducedMotion, SCROLL_EDGE_THRESHOLD_PX } from "./scroll-snap-math";

export function useScrollSnapCarousel(itemCount: number) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef(0);
  const maxIndexRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const [state, setState] = useState({ activeIndex: 0, pageCount: 1, hasOverflow: false, canPrev: false, canNext: false });

  const sync = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxLeft = getMaxScrollLeft(el);
    const hasOverflow = maxLeft > SCROLL_EDGE_THRESHOLD_PX;
    const maxIdx = getMaxScrollIndex(el, itemCount);
    maxIndexRef.current = maxIdx;
    const activeIndex = clamp(getClosestIndex(el, itemCount, maxIdx), 0, maxIdx);
    targetRef.current = activeIndex;
    setState({ activeIndex, pageCount: maxIdx + 1, hasOverflow, canPrev: hasOverflow && el.scrollLeft > SCROLL_EDGE_THRESHOLD_PX, canNext: hasOverflow && el.scrollLeft < maxLeft - SCROLL_EDGE_THRESHOLD_PX });
  }, [itemCount]);

  const scrollToIndex = useCallback((index: number) => {
    const el = scrollerRef.current;
    if (!el || itemCount <= 0) return;
    const nextIdx = clamp(index, 0, maxIndexRef.current);
    targetRef.current = nextIdx;
    const child = el.children[nextIdx] as HTMLElement | undefined;
    if (!child) return;
    el.scrollTo({ left: Math.min(getChildScrollLeft(el, child), getMaxScrollLeft(el)), behavior: prefersReducedMotion() ? "auto" : "smooth" });
    setState((prev) => ({ ...prev, activeIndex: nextIdx }));
  }, [itemCount]);

  const onScrollerScroll = useCallback<UIEventHandler<HTMLDivElement>>(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => { rafRef.current = null; sync(); });
  }, [sync]);
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => sync());
    ro.observe(el);
    Array.from(el.children).forEach((child) => ro.observe(child));
    sync();
    return () => { ro.disconnect(); if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current); };
  }, [itemCount, sync]);
  return { scrollerRef, ...state, scrollToIndex, onScrollerScroll, scrollPrev: () => scrollToIndex(targetRef.current - 1), scrollNext: () => scrollToIndex(targetRef.current + 1) };
}
