// Single responsibility: Editorial narrative with pure-CSS word-by-word scroll illumination and Playfair title.

import type { CSSProperties } from "react";
import copyStyles from "../styles/louver-copy.module.css";
import trackStyles from "../styles/louver-track.module.css";

interface LouverNarrativeProps {
  readonly heading: string;
  readonly description: string;
}

export function LouverNarrative({ heading, description }: LouverNarrativeProps) {
  const words = description.split(" ");
  const total = Math.max(1, words.length);
  const span = 28;
  const win = Math.max(1.8, span / total);

  return (
    <div className="mx-auto flex w-full max-w-[358px] flex-col items-center justify-start sm:max-w-[600px] lg:mx-0 lg:w-[340px] lg:max-w-none lg:shrink-0 lg:items-start xl:w-[430px] 2xl:w-[479px]">
      <div className={`${trackStyles.narrativeStage} flex flex-col items-center justify-start gap-4 self-stretch text-center lg:items-start lg:gap-4 lg:text-left`}>
        <h2 className={`${copyStyles.headingCinema} m-0 w-full font-(family-name:--font-playfair) text-[20px] leading-[28px] font-bold text-(--lp-fg) sm:text-3xl sm:leading-9 lg:max-w-96 lg:text-4xl lg:leading-[48px] lg:font-semibold xl:text-5xl xl:leading-[68px]`}>
          {heading}
        </h2>
        <p aria-label={description} className="m-0 self-stretch font-(family-name:--font-dm-sans) text-[16px] leading-[24px] font-normal text-(--lp-fg) sm:text-lg sm:leading-7 lg:text-base lg:leading-7 xl:text-xl xl:leading-8">
          {words.map((word, idx) => {
            const start = 2 + (idx / total) * (span - win);
            const vars = { "--w-start": `${start.toFixed(1)}%`, "--w-end": `${(start + win).toFixed(1)}%` } as CSSProperties;
            return (
              <span key={`${word}-${idx}`} aria-hidden="true">
                <span style={vars} className="relative inline-grid align-baseline">
                  <span className={`${copyStyles.wordBase} col-start-1 row-start-1 text-(--lp-fg-dim)`}>{word}</span>
                  <span className={`${copyStyles.wordActive} col-start-1 row-start-1 inline text-(--lp-fg)`}>{word}</span>
                </span>
                {idx < total - 1 ? " " : null}
              </span>
            );
          })}
        </p>
      </div>
    </div>
  );
}

