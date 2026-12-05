// Single responsibility: CSS.supports-guarded rAF scroll progress fallback for desktop, tablet & mobile.

import { type RefObject, useEffect } from "react";

const clamp = (raw: number, start: number, end: number) => Math.min(1, Math.max(0, (raw - start) / (end - start)));

export function useSiteMapScrollFallback(sectionRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === "undefined" || typeof CSS === "undefined") return;
    const supported = CSS.supports("(animation-timeline: view()) and (animation-range: 0% 100%)");
    if (supported || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;

    let rafId = 0;
    const sync = () => {
      const rect = el.getBoundingClientRect();
      const raw = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height - window.innerHeight)));
      const fade = (1 - clamp(raw, 0.7, 0.86)).toFixed(3);
      el.style.setProperty("--map-p", clamp(raw, 0, 0.27).toFixed(3));
      el.style.setProperty("--scan1-p", clamp(raw, 0.25, 0.37).toFixed(3));
      el.style.setProperty("--pill-p", clamp(raw, 0.34, 0.65).toFixed(3));
      el.style.setProperty("--scan2-p", clamp(raw, 0.68, 0.82).toFixed(3));
      el.style.setProperty("--expand-p", clamp(raw, 0.72, 0.96).toFixed(3));
      el.style.setProperty("--pill-fade-p", fade);
      el.style.setProperty("--header-fade-p", fade);
    };

    const onScroll = () => { cancelAnimationFrame(rafId); rafId = requestAnimationFrame(sync); };
    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sectionRef]);
}
