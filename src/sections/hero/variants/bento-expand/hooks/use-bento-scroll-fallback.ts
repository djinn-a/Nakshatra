// Single responsibility: rAF-throttled scroll progress fallback when CSS Scroll-Driven Animations are unsupported.
"use client";

import { type RefObject, useEffect } from "react";

export function useBentoScrollFallback(sectionRef: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof CSS === "undefined") return;
    const supportsTimeline = CSS.supports("(animation-timeline: scroll()) and (animation-range: 0% 100%)");
    const allowsMotion = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    if (supportsTimeline || !allowsMotion) return;

    el.dataset.scrollFallback = "true";
    let rafId = 0, topOffset = 0, scrollable = 1;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      topOffset = rect.top + window.scrollY;
      scrollable = Math.max(1, rect.height - window.innerHeight);
    };
    const update = () => {
      rafId = 0;
      const progress = Math.min(1, Math.max(0, (window.scrollY - topOffset) / scrollable));
      const rProgress = Math.min(1, Math.max(0, (progress - 0.64) / 0.24));
      el.style.setProperty("--hero-p", progress.toFixed(4));
      el.style.setProperty("--results-p", rProgress.toFixed(4));
    };
    const onScroll = () => { if (!rafId) rafId = requestAnimationFrame(update); };
    const onResize = () => { measure(); onScroll(); };
    const unbind = () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); };
    measure();
    update();
    const io = new IntersectionObserver(([e]) => {
      measure(); update();
      if (e?.isIntersecting) { window.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("resize", onResize, { passive: true }); }
      else unbind();
    }, { rootMargin: "200px 0px" });
    io.observe(el);
    return () => { cancelAnimationFrame(rafId); io.disconnect(); unbind(); };
  }, [sectionRef]);
}
