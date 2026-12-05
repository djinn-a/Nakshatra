"use client";
// Single responsibility: Incremental windowing hook (12 items/page) with IntersectionObserver auto-expand.

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export function usePaginatedList<T>(items: readonly T[], pageSize = 12) {
  const [count, setCount] = useState(pageSize);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => { setCount(pageSize); }, [items, pageSize]);

  const loadMore = useCallback(() => {
    setCount((c) => Math.min(items.length, c + pageSize));
  }, [items.length, pageSize]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || count >= items.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => { if (entries.some((e) => e.isIntersecting)) loadMore(); },
      { rootMargin: "240px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [count, items.length, loadMore]);

  const sliced = useMemo(() => items.slice(0, count), [items, count]);
  return { sliced, hasMore: count < items.length, remaining: Math.max(0, items.length - count), sentinelRef, loadMore };
}
