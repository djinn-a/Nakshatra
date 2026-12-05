// Single responsibility: Renders the unfurling About pill badge with a unique-ID botanical SVG mark.

import { useId } from "react";
import pillStyles from "../styles/about-pill.module.css";
import mStyles from "../styles/about-mobile.module.css";

export function AboutPill({ label }: { readonly label: string }) {
  const gradId = useId();
  return (
    <div className={`${pillStyles.pillTrajectory} self-center lg:self-start`}>
      <span
        className={`${pillStyles.pillCapsule} ${mStyles.mPillCapsule} relative inline-flex h-8 items-center gap-1.5 rounded-full border border-(--ar-pill-border) bg-(--ar-pill-bg) px-3 py-2 font-[family-name:var(--font-dm-sans)] text-xs font-semibold tracking-wider text-(--ar-pill-fg) uppercase shadow-sm lg:h-auto lg:gap-2 lg:overflow-hidden lg:px-4 lg:py-2.5`}
      >
        <span className={`${pillStyles.pillIcon} relative z-10 inline-flex shrink-0`}>
          <svg viewBox="0 0 26 21" className="h-[14px] w-[16px] lg:h-[19px] lg:w-[23px]" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="26" y2="21" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="var(--ar-leaf)" />
                <stop offset="100%" stopColor="var(--ar-pill-fg)" stopOpacity="0.85" />
              </linearGradient>
            </defs>
            <path d="M2 18C6 7 15 2 24 2C23 11 17 19 6 19C4.5 19 3 18.6 2 18Z" fill={`url(#${gradId})`} />
            <path d="M3 17.5C9 13 15 8.5 21.5 4.5" stroke="var(--ar-bg)" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </span>
        <span className={`${pillStyles.pillLabel} relative z-10 whitespace-nowrap`}>{label}</span>
      </span>
    </div>
  );
}
