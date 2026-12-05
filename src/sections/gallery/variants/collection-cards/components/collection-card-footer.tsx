// Single responsibility: Category metadata row, polite live status, and prev/next buttons for collection-cards.

import { CollectionChevronIcon, CollectionPhotoCountIcon } from "./collection-icons";

interface CollectionCardFooterProps {
  readonly title: string;
  readonly displayCount: string;
  readonly liveAnnouncement: string;
  readonly isDark: boolean;
  readonly onStep: (delta: -1 | 1) => void;
}

export function CollectionCardFooter({
  title,
  displayCount,
  liveAnnouncement,
  isDark,
  onStep,
}: Readonly<CollectionCardFooterProps>) {
  const prevBtn = isDark
    ? "border-stone-500 text-stone-200 hover:border-[#CA8522] hover:text-[#CA8522]"
    : "border-[#1D4734] text-[#1D4734] hover:bg-[#1D4734]/10";
  const nextBtn = isDark
    ? "bg-[#CA8522] text-stone-950 hover:bg-[#D99632]"
    : "bg-[#1D4734] text-white hover:bg-[#163829]";

  return (
    <div className="flex w-full flex-col gap-4 pt-1">
      <div className={`inline-flex h-5 w-full items-center justify-between font-[family-name:var(--font-dm-sans)] text-base font-semibold tracking-wide transition-colors duration-300 ${isDark ? "text-stone-100" : "text-[#24251F]"}`}>
        <span className="truncate capitalize">{title}</span>
        <span className="flex shrink-0 items-center gap-1.5 text-sm">
          <CollectionPhotoCountIcon />
          {displayCount}
        </span>
      </div>
      <span role="status" aria-live="polite" className="sr-only">{liveAnnouncement}</span>
      <div className="inline-flex w-full items-center justify-between">
        <button type="button" onClick={() => onStep(-1)} aria-label={`Previous ${title} photo`} className={`flex size-8 cursor-pointer items-center justify-center rounded-full border transition-all duration-200 active:scale-95 ${prevBtn}`}>
          <CollectionChevronIcon direction="left" />
        </button>
        <button type="button" onClick={() => onStep(1)} aria-label={`Next ${title} photo`} className={`flex size-8 cursor-pointer items-center justify-center rounded-full transition-all duration-200 active:scale-95 ${nextBtn}`}>
          <CollectionChevronIcon direction="right" />
        </button>
      </div>
    </div>
  );
}
