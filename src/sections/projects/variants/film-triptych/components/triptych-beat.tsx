// Single responsibility: Declarative pure-CSS Beat scroll animation primitive bound to --triptych-film.

import type { CSSProperties, ElementType, ReactNode } from "react";
import { toScrollRange } from "../constants/triptych-timelines";
import type { TriptychRange } from "../constants/triptych.types";
import beatStyles from "../styles/triptych-beat.module.css";

export type BeatMotion =
  | "inFade"
  | "inOutFade"
  | "inBelow"
  | "inBelowSm"
  | "outAbove"
  | "inSettle"
  | "inLift"
  | "inDezoom"
  | "inShimmer";

export interface TriptychBeatProps {
  readonly as?: ElementType;
  readonly motion: BeatMotion;
  readonly r?: TriptychRange;
  readonly o?: TriptychRange;
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly children?: ReactNode;
}

export function TriptychBeat({ as: Tag = "div", motion, r, o, className = "", style, children }: Readonly<TriptychBeatProps>) {
  const vars: Record<string, string> = {};
  if (r) vars["--b-r"] = toScrollRange(r);
  if (o) vars["--b-o"] = toScrollRange(o);

  return (
    <Tag className={`${beatStyles.beat} ${beatStyles[motion]} ${className}`} style={{ ...vars, ...style } as CSSProperties}>
      {children}
    </Tag>
  );
}
