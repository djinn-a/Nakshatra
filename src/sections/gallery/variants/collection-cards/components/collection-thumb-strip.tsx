// Single responsibility: Upcoming preview thumbnail strip inside a collection-cards card.

import type { GalleryPhotoItem } from "../../../schema";

interface CollectionThumbStripProps {
  readonly photos: readonly GalleryPhotoItem[];
  readonly activeIndex: number;
  readonly isWideCard: boolean;
  readonly isDark: boolean;
  readonly onSelectIndex: (index: number) => void;
}

export function CollectionThumbStrip({
  photos,
  activeIndex,
  isWideCard,
  isDark,
  onSelectIndex,
}: Readonly<CollectionThumbStripProps>) {
  const total = photos.length;
  const previewCount = Math.min(3, Math.max(1, total - 1));
  const thumbIndices = Array.from({ length: previewCount }, (_, i) => (activeIndex + i + 1) % total);
  const gridColsClass = previewCount === 2 ? "grid-cols-2" : previewCount === 1 ? "grid-cols-1" : "grid-cols-3";
  const thumbHeightClass = isWideCard ? "h-[78px]" : "h-[68px]";

  return (
    <div className={`grid w-full ${gridColsClass} gap-2`}>
      {thumbIndices.map((photoIdx) => {
        const photo = photos[photoIdx];
        return (
          <button
            key={photo.id}
            type="button"
            onClick={() => onSelectIndex(photoIdx)}
            aria-label={`Preview ${photo.alt}`}
            className={`group relative ${thumbHeightClass} w-full cursor-pointer overflow-hidden rounded-[8px] border transition-all duration-200 hover:border-[#CA8522] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CA8522] active:scale-[0.97] ${isDark ? "border-stone-700/80 bg-stone-900" : "border-stone-200/90 bg-stone-100"}`}
          >
            <img src={photo.src} alt={photo.alt} loading="lazy" className="size-full object-cover transition-transform duration-300 ease-out group-hover:scale-105" />
          </button>
        );
      })}
    </div>
  );
}
