// Single responsibility: Renders styled plain, metric, USP, and serif inline copy segments.

import type { PhilosophyHighlightSegment } from "../constants/philosophy-types";
import barrelStyles from "../styles/cylinder-barrel.module.css";

export function PhilosophyItemSegments({ segments }: { readonly segments: readonly PhilosophyHighlightSegment[] }) {
  return (
    <p className="m-0 font-(family-name:--font-dm-sans) text-[13.5px] leading-[1.45] font-normal text-(--ph-fg-soft) sm:text-base sm:leading-7 lg:text-[17.5px] lg:leading-[1.6]">
      {segments.map((seg, i) => (
        <span
          key={i}
          className={
            seg.kind === "metric"
              ? `${barrelStyles.inlineMetric} inline-flex items-baseline`
              : seg.kind === "usp"
                ? barrelStyles.inlineUsp
                : seg.kind === "serif"
                  ? "font-(family-name:--font-playfair) italic font-medium text-(--ph-brand)"
                  : undefined
          }
        >
          {seg.text}
        </span>
      ))}
    </p>
  );
}
