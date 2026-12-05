// Single responsibility: Renders a single dual-layer character for zero-layout-shift scroll reveal.

import type { CSSProperties } from "react";
import charStyles from "../styles/about-chars.module.css";
import mStyles from "../styles/about-mobile.module.css";

export interface RevealCharProps {
  readonly char: string;
  readonly isHighlighted?: boolean;
  readonly startPct?: number;
  readonly endPct?: number;
}

export function RevealChar({ char, isHighlighted = true, startPct = 0, endPct = 0 }: RevealCharProps) {
  if (!isHighlighted) {
    return (
      <span data-char={char} className={`${charStyles.char} ${mStyles.mChar} relative inline-grid align-baseline`}>
        <span className="col-start-1 row-start-1 font-normal text-(--ar-muted)">{char}</span>
      </span>
    );
  }
  const vars = { "--char-start": `${startPct.toFixed(2)}%`, "--char-end": `${endPct.toFixed(2)}%` } as CSSProperties;
  return (
    <span data-char={char} className={`${charStyles.char} ${mStyles.mChar} relative inline-grid align-baseline`} style={vars}>
      <span className={`${charStyles.charBase} ${mStyles.mCharBase} col-start-1 row-start-1 font-normal text-(--ar-muted)`}>{char}</span>
      <span className={`${charStyles.charActive} ${mStyles.mCharActive} col-start-1 row-start-1 inline font-medium text-(--ar-fg)`}>{char}</span>
    </span>
  );
}
