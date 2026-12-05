// Single responsibility: Single numbered editorial difference row with hairline divider and subtle hover tint.

import type { LifestyleDifference } from "../../../schema";
import styles from "../styles/lifestyle-editorial.module.css";

interface LifestyleItemProps {
  readonly item: LifestyleDifference;
  readonly index: number;
}

export function LifestyleItem({ item, index }: LifestyleItemProps) {
  const spacingClass = index === 0 ? "border-t-0 pt-0 lg:pt-0" : "border-t";

  return (
    <div
      className={`${styles.itemRow} -mx-3 flex gap-[clamp(1.5rem,4vw,3rem)] rounded-lg px-3 py-[clamp(2.5rem,5vw,3rem)] ${spacingClass}`}
    >
      <div className="shrink-0 pt-1.5">
        <span className="text-[clamp(0.75rem,1vw,0.875rem)] font-semibold tracking-widest text-(--le-num) transition-colors duration-300">
          {item.id}
        </span>
      </div>

      <div className="flex flex-1 flex-col items-start text-left">
        <h3 className="mb-[clamp(0.75rem,2vw,1rem)] [font-family:var(--font-playfair)] text-[16px] leading-[24px] font-bold text-(--le-item-title) transition-colors duration-300 lg:text-[32px] lg:leading-[40px]">
          {item.title}
        </h3>
        <p className="max-w-xl text-left [font-family:var(--font-dm-sans)] text-[14px] leading-[22px] font-normal text-(--le-item-body) transition-colors duration-300 lg:text-[clamp(0.875rem,1.5vw,1rem)] lg:leading-relaxed">
          {item.description}
        </p>
      </div>
    </div>
  );
}
