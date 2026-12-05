"use client";
import { useEffect, useState, type RefObject } from "react";

const FALLBACK_HERO_END = 560;
const DESKTOP_MIN = 1024;

export interface ScrollMorphState { progress: number; isDesktop: boolean; reducedMotion: boolean; }

export function useScrollMorph(ref: RefObject<HTMLElement | null>): ScrollMorphState {
  const [state, setState] = useState<ScrollMorphState>({ progress: 0, isDesktop: false, reducedMotion: false });

  useEffect(() => {
    let rafId: number | null = null;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const reducedMotion = mq.matches;
      const isDesktop = window.innerWidth >= DESKTOP_MIN;
      if (ref.current?.closest('[data-static-preview="true"]')) {
        setState({ progress: 0, isDesktop, reducedMotion: true });
        return;
      }
      const hero = document.querySelector<HTMLElement>("main section, section");
      const heroEnd = hero && hero.offsetHeight > 0 ? Math.max(FALLBACK_HERO_END, Math.round(hero.offsetTop + hero.offsetHeight)) : FALLBACK_HERO_END;
      const span = Math.max(240, Math.min(heroEnd, window.innerHeight || 800));
      const raw = Math.min(1, Math.max(0, window.scrollY / span));
      const progress = reducedMotion ? (raw > 0.05 ? 1 : 0) : Math.round(raw * 100) / 100;
      setState((p) => (p.progress === progress && p.isDesktop === isDesktop && p.reducedMotion === reducedMotion ? p : { progress, isDesktop, reducedMotion }));
    };
    const onEvent = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => { update(); rafId = null; });
    };
    update();
    window.addEventListener("scroll", onEvent, { passive: true });
    window.addEventListener("resize", onEvent, { passive: true });
    return () => {
      window.removeEventListener("scroll", onEvent);
      window.removeEventListener("resize", onEvent);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [ref]);

  return state;
}
