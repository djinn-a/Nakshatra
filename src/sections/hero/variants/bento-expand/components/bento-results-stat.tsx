// Single responsibility: Renders a single metric figure with rolling odometer digits.
"use client";

import type { BentoResultMetric } from "../constants/bento-results.data";
import { BentoDigitReel } from "./bento-digit-reel";

interface BentoResultsStatProps {
  readonly metric: BentoResultMetric;
  readonly index: number;
  readonly isTriggered: boolean;
}

export function BentoResultsStat({ metric, index, isTriggered }: BentoResultsStatProps) {
  const digits = metric.value.split("").map(Number);
  const baseDelay = index * 140;

  return (
    <div className="flex w-full flex-col items-center gap-1.5 text-center sm:gap-2.5 lg:w-[280px] lg:gap-4">
      <span
        aria-label={metric.value}
        className="inline-flex items-center justify-center font-(family-name:--font-playfair) text-4xl font-semibold leading-none sm:text-5xl lg:leading-none"
        style={{ color: "var(--be-results-fg, #ffffff)" }}
      >
        {digits.map((digit, dIdx) => (
          <BentoDigitReel key={dIdx} digit={digit} isTriggered={isTriggered} delayMs={baseDelay + dIdx * 70} />
        ))}
      </span>
      <p
        className="max-w-[240px] font-(family-name:--font-dm-sans) text-xs font-semibold leading-5 sm:text-base sm:leading-6"
        style={{ color: "var(--be-results-fg, #ffffff)" }}
      >
        <span className="block uppercase tracking-wide">{metric.line1}</span>
        <span className="block">{metric.line2}</span>
      </p>
    </div>
  );
}
