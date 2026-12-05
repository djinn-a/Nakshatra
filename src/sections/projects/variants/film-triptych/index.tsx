// Single responsibility: Theme-adaptive Zero-JS "Build · Live · Stay" Fluid Accordion Triptych variant.

import type { SectionRendererProps } from "@/types";
import { PROJECTS_DEFAULT_CONFIG, type ProjectsConfig } from "../../schema";
import { TriptychBeat } from "./components/triptych-beat";
import { TriptychHeader } from "./components/triptych-header";
import { TriptychVerbPanel } from "./components/triptych-verb-panel";
import { TRIPTYCH_CHAPTERS, TRIPTYCH_HEADER_DEFAULTS } from "./constants/triptych-cards.data";
import { resolveTriptychThemeVars } from "./constants/triptych-theme";
import { TRIPTYCH_TIMELINE as T } from "./constants/triptych-timelines";
import dTri from "./styles/triptych-desktop.module.css";
import media from "./styles/triptych-media.module.css";
import mTri from "./styles/triptych-mobile.module.css";
import track from "./styles/triptych-track.module.css";
import vTri from "./styles/triptych-verbs.module.css";

const VERBS = [`${vTri.verb} ${vTri.v1} ${mTri.mV1}`, `${vTri.verb} ${vTri.v2} ${mTri.mV2}`, `${vTri.verb} ${vTri.v3} ${mTri.mV3} ${mTri.mVerbStay}`] as const;

export function FilmTriptychProjects({ config, theme, surface, resolvedTokens }: SectionRendererProps<ProjectsConfig>) {
  const c = { ...PROJECTS_DEFAULT_CONFIG, ...config };
  const isDefaultCopy = c.headingPrefix === PROJECTS_DEFAULT_CONFIG.headingPrefix && c.headingAccent === PROJECTS_DEFAULT_CONFIG.headingAccent;
  const headingPrefix = isDefaultCopy ? TRIPTYCH_HEADER_DEFAULTS.headingPrefix : c.headingPrefix;
  const headingAccent = isDefaultCopy ? TRIPTYCH_HEADER_DEFAULTS.headingAccent : c.headingAccent;
  const description = isDefaultCopy ? TRIPTYCH_HEADER_DEFAULTS.description : c.description;
  const vars = resolveTriptychThemeVars(theme, surface, resolvedTokens);

  return (
    <section aria-label={c.sectionLabel || TRIPTYCH_HEADER_DEFAULTS.badgeLabel} style={vars} className={`${track.root} ${dTri.triRoot} ${mTri.mRoot}`}>
      <div className={track.track}>
        <div className={track.stage}>
          <TriptychHeader headingPrefix={headingPrefix} headingAccent={headingAccent} description={description} inRange={T.header.in} outRange={T.header.out} />
          <TriptychBeat motion="inBelow" r={T.panelsIn} className={`${track.layer} z-10`}>
            <TriptychVerbPanel spec={TRIPTYCH_CHAPTERS[0]} panelClass={`${dTri.panel} ${dTri.p1} ${mTri.mP1}`} verbClass={VERBS[0]} mediaClass={media.media1} dezoom={T.live.dezoom} contentIn={T.live.content.in} contentOut={T.live.content.out} panelInsetClass="inset-x-0 top-0 bottom-[10%] lg:inset-y-0 lg:left-0 lg:right-[12%]" eager />
            <TriptychVerbPanel spec={TRIPTYCH_CHAPTERS[1]} panelClass={`${dTri.panel} ${dTri.p2} ${mTri.mP2}`} verbClass={VERBS[1]} mediaClass={media.media2} dezoom={T.build.dezoom} contentIn={T.build.content.in} contentOut={T.build.content.out} panelInsetClass="inset-x-0 top-[5%] bottom-[5%] lg:inset-y-0 lg:left-[6%] lg:right-[6%]" />
            <TriptychVerbPanel spec={TRIPTYCH_CHAPTERS[2]} panelClass={`${dTri.panel} ${dTri.p3} ${mTri.mP3}`} verbClass={VERBS[2]} mediaClass={media.media3} dezoom={T.stay.dezoom} contentIn={T.stay.content.in} panelInsetClass="inset-x-0 top-[10%] bottom-0 lg:inset-y-0 lg:left-[12%] lg:right-0" />
          </TriptychBeat>
        </div>
      </div>
    </section>
  );
}
