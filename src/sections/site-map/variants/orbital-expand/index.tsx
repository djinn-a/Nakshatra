// Single responsibility: Theme-adaptive 4-phase scroll-driven Master Site Map orchestrator.
"use client";

import { type CSSProperties, useRef } from "react";
import type { SectionRendererProps } from "@/types";
import { SITE_MAP_DEFAULT_CONFIG, type SiteMapConfig } from "../../schema";
import { SiteMapCanvas } from "./components/site-map-canvas";
import { SiteMapHeader } from "./components/site-map-header";
import { SiteMapMobilePills } from "./components/site-map-mobile-pills";
import { SiteMapOrbitPills } from "./components/site-map-orbit-pills";
import { useSiteMapScrollFallback } from "./hooks/use-site-map-scroll-fallback";
import trackStyles from "./styles/site-map-track.module.css";

export function OrbitalExpandSiteMap({ config, theme, surface, resolvedTokens }: SectionRendererProps<SiteMapConfig>) {
  const sectionRef = useRef<HTMLElement>(null);
  useSiteMapScrollFallback(sectionRef);

  const c = { ...SITE_MAP_DEFAULT_CONFIG, ...config };
  const isAccent = surface === "accent";
  const isDark = surface === "dark" || (surface !== "light" && theme.id === "midnight-dark");
  const vars = {
    "--sm-track-bg": isAccent ? resolvedTokens.bg : isDark ? "#0c0b09" : "#f5f2ea",
    "--sm-heading": isAccent ? "#ffffff" : isDark ? "#fafaf9" : "#292524",
    "--sm-subtitle": isAccent ? "#e0e7ff" : isDark ? "#a8a29e" : "#78716c",
    "--sm-pill-bg": isAccent ? "rgba(15, 23, 42, 0.88)" : isDark ? "#181613" : "#ffffff",
    "--sm-pill-text": isAccent || isDark ? "#fafaf9" : "#24251f",
    "--sm-gold": isAccent ? "#fbbf24" : isDark ? "#e09f3e" : "#ca8522",
    "--sm-gold-glow": isDark || isAccent ? "rgba(224, 159, 62, 0.24)" : "rgba(202, 133, 34, 0.14)",
    "--sm-map-shadow": isDark || isAccent ? "rgba(0, 0, 0, 0.45)" : "rgba(28, 25, 23, 0.12)",
  } as CSSProperties;

  return (
    <section ref={sectionRef} aria-label={c.title} style={vars} className={trackStyles.sectionTrack}>
      <div className={trackStyles.stickyViewport}>
        <SiteMapHeader title={c.title} subtitle={c.subtitle} />
        <div className={trackStyles.mapLayer}>
          <div className={trackStyles.mapStage}>
            <SiteMapOrbitPills pills={c.pills} />
            <SiteMapCanvas src={c.mapImageSrc} alt={c.mapImageAlt} />
            <SiteMapMobilePills pills={c.pills} />
          </div>
        </div>
      </div>
    </section>
  );
}
