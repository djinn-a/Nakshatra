"use client";
// Single responsibility: Reactively detects previous sibling's [data-bridge-out="curtain"] across mode switches & reorders.

import { useEffect, type RefObject } from "react";

export function useAdjacentCurtainBridge(rootRef: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let activePrev: HTMLElement | null = null;
    const clear = () => {
      delete root.dataset.curtainActive;
      if (activePrev) { delete activePrev.dataset.curtainLinked; activePrev = null; }
    };
    const sync = () => {
      clear();
      if (root.closest('[data-static-preview="true"]')) return;
      const prev = root.closest<HTMLElement>("[data-section-slot]")?.previousElementSibling as HTMLElement | null;
      if (!prev?.querySelector<HTMLElement>('[data-bridge-out="curtain"]')) return;
      activePrev = prev;
      root.dataset.curtainActive = "true";
      prev.dataset.curtainLinked = "true";
    };
    sync();
    const main = root.closest("main");
    const mo = main ? new MutationObserver(sync) : null;
    mo?.observe(main!, { attributes: true, attributeFilter: ["data-static-preview"], childList: true });
    return () => { mo?.disconnect(); clear(); };
  }, [rootRef]);
}
