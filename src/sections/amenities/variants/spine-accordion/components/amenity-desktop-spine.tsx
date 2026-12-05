// Single responsibility: Interactive clickable vertical spine button with directional arrow & rotated label.

import type { AmenityCardItem } from "../../../schema";
import spineMotion from "../styles/amenities-desktop-spine.module.css";

interface AmenityDesktopSpineProps {
  readonly item: AmenityCardItem;
  readonly index: number;
  readonly state: "left" | "open" | "right";
  readonly onSelect: (index: number) => void;
}

export function AmenityDesktopSpine({ item, index, state, onSelect }: Readonly<AmenityDesktopSpineProps>) {
  const isOpen = state === "open";

  return (
    <button
      type="button"
      onClick={() => onSelect(index)}
      data-state={state}
      aria-expanded={isOpen}
      aria-label={`Open ${item.number} ${item.title}`}
      className={`group ${spineMotion.spineBtn} flex flex-col items-center justify-between pt-3 pb-2`}
    >
      <svg
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        className={`h-5 w-5 text-[var(--ea-muted)] group-hover:text-[var(--ea-accent)] ${spineMotion.arrowIcon}`}
      >
        <path d="M15 10H5m0 0 4-4m-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={`${spineMotion.spineVerticalCopy} flex items-center gap-3 text-[var(--ea-muted)] transition-colors duration-300 group-hover:text-[var(--ea-ink)]`}>
        <span className="font-(family-name:--font-playfair) text-3xl font-normal leading-none xl:text-[36px]">{item.number}</span>
        <span className="font-(family-name:--font-dm-sans) text-xs font-medium tracking-[0.14em] uppercase xl:text-[13px]">{item.title}</span>
      </span>
    </button>
  );
}
