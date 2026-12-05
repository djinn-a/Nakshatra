"use client";
// Single responsibility: Theme-adaptive 6-card Spine Accordion section orchestrator (200svh desktop / auto mobile).

import { type CSSProperties, useRef } from "react";
import type { SectionRendererProps } from "@/types";
import { AMENITIES_DEFAULT_CONFIG, type AmenitiesConfig } from "../../schema";
import { AmenitiesDesktopStage } from "./components/amenities-desktop-stage";
import { AmenitiesMobileStack } from "./components/amenities-mobile-stack";
import { useAmenitiesController } from "./hooks/use-amenities-controller";
import trackStyles from "./styles/amenities-track.module.css";

export function SpineAccordionAmenities({ config, theme, surface, resolvedTokens }: SectionRendererProps<AmenitiesConfig>) {
  const c = { ...AMENITIES_DEFAULT_CONFIG, ...config };
  const items = c.items.length > 0 ? c.items : AMENITIES_DEFAULT_CONFIG.items;
  const sectionRef = useRef<HTMLElement>(null);
  const { activeIndex, selectCard } = useAmenitiesController(sectionRef, items.length);

  const isAccent = surface === "accent";
  const isDark = surface === "dark" || (surface !== "light" && theme.id === "midnight-dark");
  const vars = {
    "--ea-bg": isAccent ? resolvedTokens.bg : isDark ? "#0c0b09" : "#f5f2ea",
    "--ea-ink": isAccent ? "#ffffff" : isDark ? "#fafaf9" : "#24251f",
    "--ea-body": isAccent ? "#e0e7ff" : isDark ? "#a8a29e" : "#57564f",
    "--ea-muted": isAccent ? "#c7d2fe" : isDark ? "#78716c" : "#8b8a7c",
    "--ea-accent": isAccent ? "#fde68a" : isDark ? "#6ee7b7" : "#1d4734",
    "--ea-border": isDark || isAccent ? "rgba(255, 255, 255, 0.16)" : "rgba(36, 37, 31, 0.16)",
    "--ea-photo-bg": isAccent ? "rgba(15, 23, 42, 0.35)" : isDark ? "#181613" : "#e8e3d6",
    "--ea-spine-hover": isDark || isAccent ? "rgba(255, 255, 255, 0.06)" : "rgba(29, 71, 52, 0.045)",
  } as CSSProperties;

  return (
    <section ref={sectionRef} aria-label={c.sectionLabel} style={vars} className={trackStyles.amenitiesTrack}>
      <div className={trackStyles.stickyStage}>
        <AmenitiesDesktopStage items={items} activeIndex={activeIndex} onSelect={selectCard} />
        <AmenitiesMobileStack items={items} activeIndex={activeIndex} onSelect={selectCard} />
      </div>
    </section>
  );
}
