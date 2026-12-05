// Single responsibility: Reusable split chapter scaffold (iris open -> full-bleed -> split-frame shrink + details panel).

import type { ReactNode } from "react";
import type { AscentRange } from "../constants/ascent-timelines";
import track from "../styles/ascent-track.module.css";
import { AscentBeat, type AscentKf } from "./ascent-beat";

const SHRINK_CLIP = { "--clip-from": "var(--full-clip)", "--clip-to": "var(--split-clip)" } as const;
const SHRINK_IMG = { "--ox": "var(--split-img-x, 0px)", "--oy": "var(--split-img-y, -21svh)", "--os": "var(--split-img-s, 0.92)", "--oo": 1 } as const;

export interface AscentSplitChapterProps {
  readonly className?: string;
  readonly staticHero?: boolean;
  readonly enter?: { readonly kf: AscentKf; readonly r: AscentRange };
  readonly leave?: { readonly kf: AscentKf; readonly o: AscentRange };
  readonly iris?: { readonly from: string; readonly r: AscentRange };
  readonly shrink: AscentRange;
  readonly media: ReactNode;
  readonly panel: ReactNode;
}

export function AscentSplitChapter({ className = "", staticHero = false, enter, leave, iris, shrink, media, panel }: AscentSplitChapterProps) {
  return (
    <AscentBeat
      in={enter?.kf}
      r={enter?.r}
      out={leave?.kf}
      o={leave?.o}
      className={`${track.scene} ${staticHero ? track.staticHero : track.staticHide} ${className}`}
    >
      <AscentBeat in={iris ? "clip" : undefined} r={iris?.r} vars={iris ? { "--clip-from": iris.from, "--clip-to": "var(--full-clip)" } : undefined} className={track.media}>
        <AscentBeat in="clip" r={shrink} vars={SHRINK_CLIP} className={`${track.shrinkClip} absolute inset-0 overflow-hidden`}>
          <AscentBeat out="shift-o" o={shrink} vars={SHRINK_IMG} className="absolute inset-0">
            {media}
          </AscentBeat>
        </AscentBeat>
      </AscentBeat>
      {panel}
    </AscentBeat>
  );
}
