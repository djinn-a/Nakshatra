// Single responsibility: Renders a vertical rolling digit column for the Phase 4 odometer effect.
"use client";

interface BentoDigitReelProps {
  readonly digit: number;
  readonly isTriggered: boolean;
  readonly delayMs?: number;
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export function BentoDigitReel({ digit, isTriggered, delayMs = 0 }: BentoDigitReelProps) {
  const shiftPercent = ((10 + digit) * 100) / DIGITS.length;

  return (
    <span className="relative inline-block h-[1.12em] overflow-clip align-top leading-[1.12em]">
      <span
        aria-hidden="true"
        className="flex flex-col tabular-nums transition-transform duration-[1800ms] will-change-transform motion-reduce:transition-none"
        style={{
          transform: isTriggered ? `translate3d(0, -${shiftPercent}%, 0)` : "translate3d(0, 0%, 0)",
          transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
          transitionDelay: `${delayMs}ms`,
        }}
      >
        {DIGITS.map((d, i) => (
          <span key={i} className="flex h-[1.12em] select-none items-center justify-center">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}
