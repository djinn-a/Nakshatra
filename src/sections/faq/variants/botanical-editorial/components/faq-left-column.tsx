// Single responsibility: Sticky editorial Left Column with botanical pill badge, Playfair heading, and DM Sans subtext.

import badgeStyles from "../styles/faq-badge.module.css";
import stageStyles from "../styles/faq-stage.module.css";
import { FaqBadgeIcon } from "./faq-badge-icon";

interface FaqLeftColumnProps {
  readonly eyebrow: string;
  readonly showBadge: boolean;
  readonly heading: string;
  readonly subtitle?: string;
}

export function FaqLeftColumn({ eyebrow, showBadge, heading, subtitle }: Readonly<FaqLeftColumnProps>) {
  const hasBadge = showBadge && eyebrow.trim().length > 0;
  return (
    <div className={stageStyles.leftColumn}>
      {hasBadge ? (
        <div
          className={`${badgeStyles.faqPillBadge} mb-4 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2`}
        >
          <FaqBadgeIcon />
          <span className="font-[family-name:var(--font-dm-sans)] text-xs leading-4 font-semibold uppercase tracking-wide sm:text-sm">
            {eyebrow}
          </span>
        </div>
      ) : null}
      <h2
        className="font-[family-name:var(--font-playfair)] text-3xl leading-[1.15] font-semibold tracking-[-0.015em] sm:text-4xl xl:text-[50px]"
        style={{ color: "var(--faq-heading)" }}
      >
        {heading}
      </h2>
      {subtitle ? (
        <p
          className="mt-4 max-w-[42ch] font-[family-name:var(--font-dm-sans)] text-base leading-[1.72] font-normal"
          style={{ color: "var(--faq-body)" }}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
