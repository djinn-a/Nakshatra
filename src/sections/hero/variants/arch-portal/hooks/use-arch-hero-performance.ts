"use client";

import { type RefObject, useEffect } from "react";

export function useArchHeroPerformance(sectionRef: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === "undefined") return;
    const supportsTl = typeof CSS !== "undefined" && CSS.supports("(animation-timeline: view()) and (animation-range: 0% 100%)");
    const allowsMotion = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    if (supportsTl || !allowsMotion) return;
    el.dataset.scrollFallback = "true";
    let rafId = 0, topOffset = 0, scrollable = 1;
    const measure = () => {
      const r = el.getBoundingClientRect();
      topOffset = r.top + window.scrollY;
      scrollable = Math.max(1, r.height - window.innerHeight);
    };
    const update = () => {
      rafId = 0;
      const p = Math.min(1, Math.max(0, (window.scrollY - topOffset) / scrollable));
      el.style.setProperty("--arch-p", p.toFixed(4));
    };
    const onScroll = () => { if (!rafId) rafId = requestAnimationFrame(update); };
    const onResize = () => { measure(); onScroll(); };
    const unbind = () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); };
    measure();
    update();
    const io = new IntersectionObserver(([e]) => {
      if (!e) return;
      measure();
      update();
      if (e.isIntersecting) { window.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("resize", onResize, { passive: true }); }
      else unbind();
    }, { rootMargin: "150px 0px", threshold: 0.01 });
    io.observe(el);
    return () => { cancelAnimationFrame(rafId); io.disconnect(); unbind(); };
  }, [sectionRef]);
}
