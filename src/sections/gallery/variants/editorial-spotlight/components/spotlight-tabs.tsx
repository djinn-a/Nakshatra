// Single responsibility: Sleek architectural category tabs with photo counts for editorial-spotlight.

import type { GalleryCollectionItem } from "../../../schema";

interface SpotlightTabsProps {
  readonly collections: readonly GalleryCollectionItem[];
  readonly activeIndex: number;
  readonly isDark: boolean;
  readonly onSelectCollection: (index: number) => void;
}

export function SpotlightTabs({ collections, activeIndex, isDark, onSelectCollection }: Readonly<SpotlightTabsProps>) {
  return (
    <div role="tablist" aria-label="Gallery collections" className="flex flex-wrap items-center gap-2">
      {collections.map((col, idx) => {
        const active = idx === activeIndex;
        const count = String(col.photos.length).padStart(2, "0");
        const tabCls = active
          ? isDark
            ? "border-[#CA8522] bg-[#CA8522] text-stone-950 shadow-sm"
            : "border-[#1D4734] bg-[#1D4734] text-white shadow-sm"
          : isDark
            ? "border-stone-700/90 bg-stone-900/70 text-stone-300 hover:border-stone-500 hover:text-stone-100"
            : "border-[#DED7CA] bg-white/80 text-stone-700 hover:border-stone-400 hover:text-stone-900";
        return (
          <button key={col.id} role="tab" aria-selected={active} type="button" onClick={() => onSelectCollection(idx)} className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 font-[family-name:var(--font-dm-sans)] text-xs font-semibold tracking-wide transition-all duration-200 sm:text-sm ${tabCls}`}>
            <span>{col.title}</span>
            <span className={`text-[11px] font-medium ${active ? "opacity-80" : "opacity-55"}`}>{count}</span>
          </button>
        );
      })}
    </div>
  );
}
