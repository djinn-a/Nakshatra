// Single responsibility: GPU-only compositor word stagger (translate3d + opacity) driven by --triptych-film.

import type { CSSProperties } from "react";
import wordStyles from "../styles/triptych-words.module.css";

export interface TriptychStaggerWordsProps {
  readonly text: string;
  readonly in0: number;
  readonly inSpread?: number;
  readonly inDur?: number;
  readonly out0?: number;
  readonly outSpread?: number;
  readonly outDur?: number;
}

export function TriptychStaggerWords({
  text, in0, inSpread = 5.5, inDur = 4.5, out0 = 105, outSpread = 4, outDur = 3.5,
}: Readonly<TriptychStaggerWordsProps>) {
  const words = text.trim().split(/\s+/);
  const denom = Math.max(words.length - 1, 1);
  const trackVars = {
    "--in0": `${in0}%`, "--in-s": `${inSpread}%`, "--in-d": `${inDur}%`,
    "--out0": `${out0}%`, "--out-s": `${outSpread}%`, "--out-d": `${outDur}%`,
  } as CSSProperties;

  return (
    <span style={trackVars} className={wordStyles.staggerTrack} aria-label={text}>
      {words.map((word, idx) => {
        const f = Number((idx / denom).toFixed(4));
        const style = { "--f": f, "--rf": Number((1 - f).toFixed(4)) } as CSSProperties;
        return (
          <span key={`${idx}-${word}`} style={style} className={`mr-[0.28em] inline-block whitespace-nowrap ${wordStyles.charWord}`}>
            {word}
          </span>
        );
      })}
    </span>
  );
}
