// Single responsibility: Renders the editorial paragraph with character-level scroll illumination.

import React from "react";
import charStyles from "../styles/about-chars.module.css";
import { getHighlightedWordIndices } from "../utils/highlight-words";
import { RevealChar } from "./reveal-char";

export interface AboutParagraphProps {
  readonly text: string;
  readonly highlightPhrases?: readonly string[];
}

const REVEAL_START = 24;
const REVEAL_SPAN = 28;

export function AboutParagraph({ text, highlightPhrases }: AboutParagraphProps) {
  const words = text.split(" ");
  const highlighted = getHighlightedWordIndices(words, highlightPhrases);
  const totalChars = Math.max(1, words.reduce((s, w, i) => (highlighted.has(i) ? s + Array.from(w).length : s), 0));
  const charWin = Math.max(0.8, REVEAL_SPAN / totalChars);
  let counter = 0;

  return (
    <p
      aria-label={text}
      className={`${charStyles.headingMove} m-0 w-full max-w-[360px] text-center font-[family-name:var(--font-dm-sans)] text-[20px] leading-[1.38] font-normal text-(--ar-fg) sm:max-w-[620px] sm:text-[28px] sm:leading-[1.32] md:max-w-[680px] md:text-[32px] lg:max-w-none lg:text-[clamp(34px,4.2svh,44px)] lg:leading-[1.28] lg:font-medium`}
    >
      {words.map((word, wordIdx) => (
        <React.Fragment key={`${word}-${wordIdx}`}>
          <span className="inline-block whitespace-nowrap" aria-hidden="true">
            {Array.from(word).map((char, charIdx) => {
              if (!highlighted.has(wordIdx)) return <RevealChar key={`${char}-${charIdx}`} char={char} isHighlighted={false} />;
              const startPct = REVEAL_START + (counter++ / totalChars) * (REVEAL_SPAN - charWin);
              return <RevealChar key={`${char}-${charIdx}`} char={char} isHighlighted startPct={startPct} endPct={startPct + charWin} />;
            })}
          </span>
          {wordIdx < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </p>
  );
}
