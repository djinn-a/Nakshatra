// Single responsibility: Declarative Beat animation primitive bound to the --ns-pf scroll timeline.

import type { CSSProperties, ElementType, ReactNode } from "react";
import type { PreludeRange } from "../constants/prelude-timelines";
import kf from "../styles/prelude-keyframes.module.css";

export type PreludeKf = "fade" | "below-sm" | "above" | "blur" | "lift" | "shift-o" | "shimmer";

function edge(n: number): string {
  if (n < 0) return `entry ${+(100 + n).toFixed(2)}%`;
  if (n > 100) return `exit ${+(n - 100).toFixed(2)}%`;
  return `contain ${+n.toFixed(2)}%`;
}

export function toPreludeRange(r: PreludeRange): string {
  return typeof r === "string" ? r : `${edge(r[0])} ${edge(r[1])}`;
}

const ANIM_CLASS: Record<string, string> = {
  "fade:": kf.inFade, "fade:fade": kf.inOutFade, "below-sm:": kf.inBelowSm, "below-sm:fade": kf.inBelowSmOutFade,
  "below-sm:above": kf.inBelowSmOutAbove, "blur:fade": kf.inBlurOutFade, "lift:": kf.inLift,
  "shimmer:": kf.inShimmer, ":above": kf.outAbove, ":shift-o": kf.outShiftO,
};

export interface PreludeBeatProps {
  readonly as?: ElementType;
  readonly in?: PreludeKf;
  readonly r?: PreludeRange;
  readonly out?: PreludeKf;
  readonly o?: PreludeRange;
  readonly vars?: Readonly<Record<string, string | number>>;
  readonly className?: string;
  readonly style?: CSSProperties;
  readonly children?: ReactNode;
}

export function PreludeBeat({ as: Tag = "div", in: inKf, r, out, o, vars, className = "", style, children }: PreludeBeatProps) {
  const beatVars: Record<string, string | number> = { ...vars };
  if (inKf && r) beatVars["--b-r"] = toPreludeRange(r);
  if (out && o) beatVars["--b-o"] = toPreludeRange(o);
  const animCls = ANIM_CLASS[`${inKf ?? ""}:${out ?? ""}`] ?? "";
  return <Tag className={`${kf.beat} ${animCls} ${className}`} style={{ ...beatVars, ...style } as CSSProperties}>{children}</Tag>;
}
