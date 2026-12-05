// Single responsibility: Full-bleed cinematic active photo stage with floating controls & expand trigger.

import type { GalleryPhotoItem } from "../../../schema";
import styles from "../styles/spotlight-stage.module.css";
import { SpotlightChevronIcon, SpotlightExpandIcon } from "./spotlight-icons";

interface SpotlightStageProps {
  readonly photo: GalleryPhotoItem;
  readonly collectionTitle: string;
  readonly photoIndex: number;
  readonly totalPhotos: number;
  readonly isDark: boolean;
  readonly onStep: (delta: -1 | 1) => void;
  readonly onOpenLightbox: () => void;
}

export function SpotlightStage({ photo, collectionTitle, photoIndex, totalPhotos, isDark, onStep, onOpenLightbox }: Readonly<SpotlightStageProps>) {
  const indexLabel = `${String(photoIndex + 1).padStart(2, "0")} / ${String(totalPhotos).padStart(2, "0")}`;

  return (
    <div className={`group relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border transition-colors duration-300 sm:aspect-[16/10] lg:aspect-[16/9] lg:max-h-[480px] ${isDark ? "border-stone-800 bg-stone-900" : "border-[#DED7CA] bg-stone-200"}`}>
      <img key={photo.id} src={photo.src} alt={photo.alt} className={`${styles.stageImage} size-full object-cover`} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
      <button type="button" onClick={onOpenLightbox} aria-label={`Expand ${collectionTitle} gallery`} className="absolute top-4 right-4 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-black/45 px-3.5 py-2 font-[family-name:var(--font-dm-sans)] text-xs font-medium text-white backdrop-blur-md transition duration-200 hover:bg-black/65 active:scale-95">
        <SpotlightExpandIcon />
        <span className="hidden sm:inline">View Fullscreen</span>
      </button>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-6">
        <div className="flex max-w-[72%] flex-col gap-1 text-white">
          <span className="font-[family-name:var(--font-dm-sans)] text-xs font-semibold tracking-[0.16em] text-[#E6B15C] uppercase">{collectionTitle} · {indexLabel}</span>
          <p className="line-clamp-2 font-[family-name:var(--font-dm-sans)] text-xs leading-5 text-white/90 sm:text-sm sm:leading-6">{photo.alt}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={() => onStep(-1)} aria-label="Previous photo" className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-md transition duration-200 hover:bg-white/20 active:scale-95 sm:size-10"><SpotlightChevronIcon direction="left" /></button>
          <button type="button" onClick={() => onStep(1)} aria-label="Next photo" className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-[#CA8522] text-stone-950 transition duration-200 hover:bg-[#D99632] active:scale-95 sm:size-10"><SpotlightChevronIcon direction="right" /></button>
        </div>
      </div>
    </div>
  );
}
