"use client";
// Single responsibility: Theme-adaptive 880svh 4-chapter "The Ascent" film variant with Auto-Adjacent Curtain Lift.

import { useRef, type CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import { PROJECTS_DEFAULT_CONFIG, type ProjectsConfig } from "../../schema";
import { AscentDwellingChapter } from "./components/ascent-dwelling-chapter";
import { AscentGroundChapter } from "./components/ascent-ground-chapter";
import { AscentPoster } from "./components/ascent-poster";
import { AscentSealedRetreat } from "./components/ascent-sealed-retreat";
import { resolveAscentThemeVars } from "./constants/ascent-theme";
import { ASCENT_TIMELINES as T } from "./constants/ascent-timelines";
import { useAdjacentCurtainBridge } from "./hooks/use-adjacent-curtain-bridge";
import curtain from "./styles/ascent-curtain.module.css";
import track from "./styles/ascent-track.module.css";
import varsCss from "./styles/ascent-vars.module.css";

export function AscentFilmProjects({ config, theme, surface, resolvedTokens }: SectionRendererProps<ProjectsConfig>) {
  const c = { ...PROJECTS_DEFAULT_CONFIG, ...config };
  const rootRef = useRef<HTMLElement | null>(null);
  useAdjacentCurtainBridge(rootRef);
  const themeVars = resolveAscentThemeVars(theme, surface, resolvedTokens);

  return (
    <section
      ref={rootRef}
      aria-label={c.sectionLabel || "The Ascent Film"}
      style={{ ...themeVars, "--pf-len": T.len } as CSSProperties}
      className={`${varsCss.root} ${track.root} ${curtain.root} w-full transition-colors duration-300`}
    >
      <div className={`${track.track} w-full`}>
        <div className={`${track.stage} w-full`}>
          <AscentPoster />
          <AscentGroundChapter />
          <AscentDwellingChapter />
          <AscentSealedRetreat />
        </div>
      </div>
    </section>
  );
}
