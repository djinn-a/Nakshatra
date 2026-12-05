"use client";

// Single responsibility: Adaptive 2-col wide / 3-col collection card with pure-CSS crossfade & lightbox trigger.

import { useState } from "react";
import type { GalleryCollectionItem } from "../../../schema";
import styles from "../styles/collection-cards.module.css";
import { CollectionCardFooter } from "./collection-card-footer";
import { CollectionThumbStrip } from "./collection-thumb-strip";

interface CollectionCardProps {
  readonly collection: GalleryCollectionItem;
  readonly isWideCard: boolean;
  readonly isDark: boolean;
  readonly onOpenLightbox: (collection: GalleryCollectionItem, photoIndex: number) => void;
}

export function CollectionCard({ collection, isWideCard, isDark, onOpenLightbox }: Readonly<CollectionCardProps>) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const total = collection.photos.length;
  const activePhoto = collection.photos[activeIdx] ?? collection.photos[0];
  const displayCount = String(total).padStart(2, "0");

  const selectPhoto = (nextIdx: number) => {
    setHasInteracted(true);
    setActiveIdx(nextIdx);
  };

  const cardSurface = isDark
    ? "border-stone-800 bg-[#17181B] shadow-[0px_8px_28px_rgba(0,0,0,0.45)]"
    : "border-[#DED7CA] bg-white shadow-[0px_4px_20px_rgba(202,133,34,0.16)]";

  return (
    <article className={`${styles.card} flex w-full ${isWideCard ? "max-w-[535px]" : "max-w-[360px]"} flex-col justify-between gap-4 rounded-[24px] border p-4 lg:p-[17px] ${cardSurface}`}>
      <button type="button" onClick={() => onOpenLightbox(collection, activeIdx)} aria-label={`Open ${collection.title} gallery`} className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[16px] bg-stone-200/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CA8522]">
        {activePhoto && (
          <img key={activePhoto.id} src={activePhoto.src} alt={activePhoto.alt} loading="lazy" className={`${styles.photoFade} size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]`} />
        )}
      </button>
      <div className="flex w-full flex-col gap-3">
        <CollectionThumbStrip photos={collection.photos} activeIndex={activeIdx} isWideCard={isWideCard} isDark={isDark} onSelectIndex={selectPhoto} />
        <CollectionCardFooter title={collection.title} displayCount={displayCount} isDark={isDark} liveAnnouncement={hasInteracted ? `${collection.title} photo ${activeIdx + 1} of ${total}` : ""} onStep={(d) => selectPhoto((activeIdx + d + total) % total)} />
      </div>
    </article>
  );
}
