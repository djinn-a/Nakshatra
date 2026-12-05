"use client";

import { useEffect, useRef } from "react";
import { useArchHeroPerformance } from "../hooks/use-arch-hero-performance";

export function ArchHeroClientBoundary() {
  const sentinelRef = useRef<HTMLSpanElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    sectionRef.current = sentinelRef.current?.closest("section") as HTMLElement | null;
  }, []);

  useArchHeroPerformance(sectionRef);
  return <span ref={sentinelRef} className="hidden" aria-hidden="true" />;
}
