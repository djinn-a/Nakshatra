// Single responsibility: Split editorial header pairing Playfair typography with category tabs.

import type { GalleryCollectionItem } from "../../../schema";
import { SpotlightTabs } from "./spotlight-tabs";

interface SpotlightHeaderProps {
  readonly title: string;
  readonly subtitle: string;
  readonly collections: readonly GalleryCollectionItem[];
  readonly activeCollectionIndex: number;
  readonly isDark: boolean;
  readonly onSelectCollection: (index: number) => void;
}

export function SpotlightHeader({
  title,
  subtitle,
  collections,
  activeCollectionIndex,
  isDark,
  onSelectCollection,
}: Readonly<SpotlightHeaderProps>) {
  return (
    <header className="flex w-full flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
      <div className="flex max-w-[540px] flex-col gap-3">
        <span className="font-[family-name:var(--font-dm-sans)] text-xs font-semibold tracking-[0.2em] text-[#CA8522] uppercase">
          Curated Gallery
        </span>
        <h2 className={`font-[family-name:var(--font-playfair)] text-3xl leading-tight font-semibold tracking-tight transition-colors duration-300 sm:text-5xl sm:leading-[56px] ${isDark ? "text-stone-100" : "text-stone-900"}`}>
          {title}
        </h2>
        {subtitle && (
          <p className={`font-[family-name:var(--font-dm-sans)] text-sm leading-6 transition-colors duration-300 sm:text-base sm:leading-7 ${isDark ? "text-stone-400" : "text-stone-600"}`}>
            {subtitle}
          </p>
        )}
      </div>
      <SpotlightTabs collections={collections} activeIndex={activeCollectionIndex} isDark={isDark} onSelectCollection={onSelectCollection} />
    </header>
  );
}
