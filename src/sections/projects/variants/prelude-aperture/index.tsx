"use client";
// Single responsibility: Theme-adaptive Prelude Aperture variant with Auto-Adjacent Card Bridge & standalone fallback.

import { useRef } from "react";
import type { SectionRendererProps } from "@/types";
import { PROJECTS_DEFAULT_CONFIG, type ProjectsConfig } from "../../schema";
import { PreludeAperture } from "./components/prelude-aperture";
import { PreludeHeader } from "./components/prelude-header";
import { PreludeMatchCut } from "./components/prelude-match-cut";
import { PreludeStageContent } from "./components/prelude-stage-content";
import { PRELUDE_COPY } from "./constants/prelude-copy.data";
import { resolvePreludeThemeVars } from "./constants/prelude-theme";
import { PRELUDE_TIMELINES as T } from "./constants/prelude-timelines";
import { useAdjacentCardBridge } from "./hooks/use-adjacent-card-bridge";
import bridge from "./styles/prelude-bridge.module.css";
import track from "./styles/prelude-track.module.css";
import varsCss from "./styles/prelude-vars.module.css";

export function PreludeApertureProjects({ config, theme, surface, resolvedTokens }: SectionRendererProps<ProjectsConfig>) {
  const c = { ...PROJECTS_DEFAULT_CONFIG, ...config };
  const isDefault = c.headingPrefix === PROJECTS_DEFAULT_CONFIG.headingPrefix && c.headingAccent === PROJECTS_DEFAULT_CONFIG.headingAccent;
  const rootRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const apertureRef = useRef<HTMLDivElement | null>(null);
  const media = useAdjacentCardBridge(rootRef, trackRef, apertureRef);
  const themeVars = resolvePreludeThemeVars(theme, surface, resolvedTokens);

  return (
    <section ref={rootRef} data-bridge-out="curtain" aria-label={c.sectionLabel || "Prelude Aperture"} style={{ ...themeVars, "--pf-len": T.len } as React.CSSProperties} className={`${varsCss.root} ${track.root} ${bridge.root} w-full transition-colors duration-300`}>
      <div ref={trackRef} className={`${track.track} w-full`}>
        <div className={`${track.stage} w-full`}>
          <PreludeHeader
            headingPrefix={isDefault ? PRELUDE_COPY.headingLines[0] : c.headingPrefix}
            headingAccent={isDefault ? PRELUDE_COPY.headingLines[1] : c.headingAccent}
            description={isDefault ? PRELUDE_COPY.description : c.description}
          />
          <PreludeAperture src={media.src} alt={media.alt} />
          <PreludeStageContent />
        </div>
        <div className={track.bridgeWrap} aria-hidden="true">
          <div className={track.bridge}>
            <PreludeMatchCut apertureRef={apertureRef} ghostOut={T.ghostOut} src={media.src} linked={media.linked} />
          </div>
        </div>
      </div>
    </section>
  );
}
