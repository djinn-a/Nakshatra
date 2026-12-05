// Single responsibility: Detects when Phase 4 reaches >= 85% scroll progress and triggers the odometer roll once.
"use client";

import { type RefObject, useEffect, useState } from "react";

export function useStatRollTrigger(sectionRef: RefObject<HTMLElement | null>): boolean {
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTriggered(true);
      return;
    }

    const hero = sectionRef.current;
    if (!hero) { setTriggered(true); return; }

    let secTop = 0, scrollable = 1;
    const measure = () => {
      const r = hero.getBoundingClientRect();
      secTop = r.top + window.scrollY;
      scrollable = Math.max(1, r.height - window.innerHeight);
    };

    const cleanup = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };

    const onScroll = () => {
      if ((window.scrollY - secTop) / scrollable >= 0.85) {
        setTriggered(true);
        cleanup();
      }
    };

    measure();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    return cleanup;
  }, [sectionRef]);

  return triggered;
}
