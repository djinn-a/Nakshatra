// Single responsibility: Ghost match-cut layer that detaches from the previous section's outgoing card.

import type { CSSProperties, RefObject } from "react";
import type { PreludeRange } from "../constants/prelude-timelines";
import bridge from "../styles/prelude-bridge.module.css";
import { toPreludeRange } from "./prelude-beat";

export interface PreludeMatchCutProps {
  readonly apertureRef: RefObject<HTMLDivElement | null>;
  readonly ghostOut: PreludeRange;
  readonly src: string;
  readonly linked: boolean;
}

export function PreludeMatchCut({ apertureRef, ghostOut, src, linked }: PreludeMatchCutProps) {
  return (
    <div ref={apertureRef} className={`${bridge.ghost} shadow-2xl`} style={{ "--ghost-out": toPreludeRange(ghostOut) } as CSSProperties}>
      {linked ? <img src={src} alt="" className="h-full w-full scale-[1.03] object-cover" /> : null}
    </div>
  );
}
