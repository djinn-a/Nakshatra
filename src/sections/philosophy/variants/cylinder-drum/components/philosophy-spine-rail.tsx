// Single responsibility: Curved 3D dial spine along the left edge of the philosophy cylinder.

import type { RefObject } from "react";
import type { PhilosophyTabItem } from "../constants/philosophy-types";
import spineStyles from "../styles/cylinder-spine.module.css";

export interface PhilosophySpineRailProps {
  readonly tabs: readonly PhilosophyTabItem[];
  readonly spineProgressRef: RefObject<HTMLDivElement | null>;
  readonly spineNodeRefs: RefObject<(HTMLSpanElement | null)[]>;
}

export function PhilosophySpineRail({ tabs, spineProgressRef, spineNodeRefs }: PhilosophySpineRailProps) {
  return (
    <div aria-hidden="true" className={`${spineStyles.curvedSpineRail} hidden lg:flex`}>
      <div className={spineStyles.spineTrack}>
        <div ref={spineProgressRef} className={spineStyles.spineFill} />
      </div>
      <div className={spineStyles.spineTicks}>
        {tabs.map((tab, i) => (
          <span
            key={tab.id}
            ref={(el) => { spineNodeRefs.current[i] = el; }}
            className={spineStyles.spineNode}
          >
            <span className={spineStyles.spineNodeDot} />
            <span className={spineStyles.spineNodeLabel}>{tab.indexLabel}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
