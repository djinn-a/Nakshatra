// Single responsibility: Progressive-enhancement scroll parallax fallback when CSS view-timeline is unsupported.
"use client";

import { useEffect, type RefObject } from "react";

function getGlideAmplitude(): number {
  if (typeof window === "undefined") return 28;
  if (window.innerWidth >= 1024) return 64;
  return window.innerWidth >= 640 ? 44 : 28;
}

export function useParallaxFallback(
  windowRef: RefObject<HTMLDivElement | null>,
  trackRef: RefObject<HTMLDivElement | null>,
) {
  useEffect(() => {
    const wrapper = windowRef.current;
    const track = trackRef.current;
    if (!wrapper || !track || typeof window === "undefined") return;
    if (wrapper.closest('[data-static-preview="true"]')) return;
    if (CSS.supports("(animation-timeline: view()) and (animation-range: entry)")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onScroll = () => {
      const rect = wrapper.getBoundingClientRect();
      const total = window.innerHeight + rect.height;
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / total));
      const amp = getGlideAmplitude();
      track.style.transform = `translate3d(0, ${(amp - progress * amp * 2).toFixed(1)}px, 0)`;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          window.addEventListener("scroll", onScroll, { passive: true });
          onScroll();
        } else {
          window.removeEventListener("scroll", onScroll);
        }
      },
      { threshold: 0 },
    );

    observer.observe(wrapper);
    return () => { observer.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, [windowRef, trackRef]);
}
