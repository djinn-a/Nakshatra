"use client";
// Single responsibility: Staggered idle-scheduled mount queue (1 card per 60ms) for instant shell paint & 60fps scroll.

import { useEffect, useState } from "react";

const QUEUE: Array<() => void> = [];
let timer: ReturnType<typeof setTimeout> | null = null;

function flushNext() {
  timer = null;
  QUEUE.shift()?.();
  if (QUEUE.length > 0) scheduleFlush();
}

function scheduleFlush() {
  if (timer !== null) return;
  timer = setTimeout(flushNext, 60);
}

export function useThumbMountQueue(inView: boolean): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!inView) { setReady(false); return; }
    let active = true;
    const job = () => { if (active) setReady(true); };
    QUEUE.push(job);
    scheduleFlush();
    return () => {
      active = false;
      const idx = QUEUE.indexOf(job);
      if (idx !== -1) QUEUE.splice(idx, 1);
    };
  }, [inView]);

  return inView && ready;
}