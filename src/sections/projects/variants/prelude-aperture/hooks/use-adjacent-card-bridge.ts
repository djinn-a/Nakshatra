"use client";
// Single responsibility: Reactively detects previous sibling's [data-bridge-out="card"] across mode switches & reorders.

import { useEffect, useState, type RefObject } from "react";
import { PRELUDE_FALLBACK_MEDIA } from "../constants/prelude-copy.data";
import { measureCardBridge } from "./measure-card-bridge";

export interface BridgedMedia { readonly src: string; readonly alt: string; readonly linked: boolean; }

export function useAdjacentCardBridge(rootRef: RefObject<HTMLElement | null>, trackRef: RefObject<HTMLElement | null>, apertureRef: RefObject<HTMLElement | null>): BridgedMedia {
  const [media, setMedia] = useState<BridgedMedia>({ ...PRELUDE_FALLBACK_MEDIA, linked: false });

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let raf = 0, activePrev: HTMLElement | null = null, activeImg: HTMLImageElement | null = null;
    const clear = () => {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      delete root.dataset.bridgeActive;
      if (activePrev) { delete activePrev.dataset.bridgeLinked; activePrev = null; }
      activeImg = null;
    };
    const schedule = () => {
      if (!raf && activePrev && activeImg) {
        raf = requestAnimationFrame(() => { raf = 0; if (activePrev && activeImg) measureCardBridge(root, activePrev, activeImg, trackRef.current, apertureRef.current); });
      }
    };
    const sync = () => {
      clear();
      if (root.closest('[data-static-preview="true"]')) { setMedia({ ...PRELUDE_FALLBACK_MEDIA, linked: false }); return; }
      const prev = root.closest<HTMLElement>("[data-section-slot]")?.previousElementSibling as HTMLElement | null;
      const img = prev?.querySelector<HTMLImageElement>('[data-bridge-out="card"]') ?? null;
      if (!prev || !img) { setMedia({ ...PRELUDE_FALLBACK_MEDIA, linked: false }); return; }
      activePrev = prev; activeImg = img;
      setMedia({ src: img.getAttribute("src") || PRELUDE_FALLBACK_MEDIA.src, alt: img.alt || PRELUDE_FALLBACK_MEDIA.alt, linked: true });
      schedule();
    };
    sync();
    const main = root.closest("main");
    const mo = main ? new MutationObserver(sync) : null;
    mo?.observe(main!, { attributes: true, attributeFilter: ["data-static-preview"], childList: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { mo?.disconnect(); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); clear(); };
  }, [rootRef, trackRef, apertureRef]);

  return media;
}
