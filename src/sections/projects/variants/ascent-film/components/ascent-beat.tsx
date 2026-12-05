// Single responsibility: Declarative Beat primitive bound to the --ns-pf-projects scroll timeline.

import type { CSSProperties, ElementType, ReactNode } from "react";
import type { AscentRange } from "../constants/ascent-timelines";
import kf from "../styles/ascent-keyframes.module.css";

export type AscentKf = "fade" | "below" | "below-sm" | "above" | "right" | "grow" | "settle" | "lift" | "drop" | "dezoom" | "clip" | "shift-o";

function edge(n: number): string {
  if (n < 0) return `entry ${+(100 + n).toFixed(2)}%`;
  if (n > 100) return `exit ${+(n - 100).toFixed(2)}%`;
  return `contain ${+n.toFixed(2)}%`;
}

function toRange(r: AscentRange): string {
  return typeof r === "string" ? r : `${edge(r[0])} ${edge(r[1])}`;
}

const ANIM: Record<string, string> = {
  "fade:": kf.inFade, "fade:fade": kf.inOutFade, ":fade": kf.outFade, "below:": kf.inBelow,
  "below:above": kf.inBelowOutAbove, "below:fade": kf.inBelowOutFade, "below-sm:": kf.inBelowSm,
  "below-sm:above": kf.inBelowSmOutAbove, "right:": kf.inRight, "grow:": kf.inGrow,
  "settle:": kf.inSettle, "settle:fade": kf.inSettleOutFade, "lift:": kf.inLift, "lift:drop": kf.inLiftOutDrop, ":drop": kf.outDrop,
  "dezoom:": kf.inDezoom, "clip:": kf.inClip, ":clip": kf.outClip, ":shift-o": kf.outShiftO,
};

export interface AscentBeatProps {
  readonly as?: ElementType; readonly in?: AscentKf; readonly r?: AscentRange;
  readonly out?: AscentKf; readonly o?: AscentRange; readonly vars?: Readonly<Record<string, string | number>>;
  readonly className?: string; readonly style?: CSSProperties; readonly children?: ReactNode;
}

export function AscentBeat({ as: Tag = "div", in: inKf, r, out, o, vars, className = "", style, children }: AscentBeatProps) {
  const beatVars: Record<string, string | number> = { ...vars };
  if (inKf && r) beatVars["--b-r"] = toRange(r);
  if (out && o) beatVars["--b-o"] = toRange(o);
  const animCls = ANIM[`${inKf ?? ""}:${out ?? ""}`] ?? "";
  return <Tag className={`${kf.beat} ${animCls} ${className}`} style={{ ...beatVars, ...style } as CSSProperties}>{children}</Tag>;
}
