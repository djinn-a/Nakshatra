// Single responsibility: Touch-scrollable horizontal thumbnail filmstrip rail for editorial-spotlight.

import type { GalleryPhotoItem } from "../../../schema";
import styles from "../styles/spotlight-stage.module.css";

interface SpotlightFilmstripProps {
  readonly photos: readonly GalleryPhotoItem[];
  readonly activeIndex: number;
  readonly isDark: boolean;
  readonly onSelectIndex: (index: number) => void;
}

export function SpotlightFilmstrip({ photos, activeIndex, isDark, onSelectIndex }: Readonly<SpotlightFilmstripProps>) {
  return (
    <div role="list" aria-label="Collection thumbnails" className={`${styles.filmstrip} w-full`}>
      {photos.map((photo, idx) => {
        const active = idx === activeIndex;
        const ringCls = active
          ? "border-[#CA8522] opacity-100 ring-2 ring-[#CA8522]/30"
          : isDark
            ? "border-stone-800 opacity-55 hover:border-stone-600 hover:opacity-90"
            : "border-[#DED7CA] opacity-65 hover:border-stone-400 hover:opacity-95";
        return (
          <button
            key={photo.id}
            type="button"
            onClick={() => onSelectIndex(idx)}
            aria-label={`Select photo ${idx + 1}: ${photo.alt}`}
            aria-current={active ? "true" : undefined}
            className={`${styles.thumb} relative h-[72px] w-[112px] shrink-0 cursor-pointer overflow-hidden rounded-[12px] border-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CA8522] sm:h-[84px] sm:w-[144px] ${ringCls}`}
          >
            <img src={photo.src} alt={photo.alt} loading="lazy" className="size-full object-cover" />
          </button>
        );
      })}
    </div>
  );
}
