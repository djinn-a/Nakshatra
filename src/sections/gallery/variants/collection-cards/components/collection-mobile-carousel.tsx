"use client";

// Single responsibility: Mobile & Tablet (<1024px) native CSS scroll-snap carousel with synced category pill switcher.

import { useRef, useState } from "react";
import type { GalleryCollectionItem } from "../../../schema";
import styles from "../styles/collection-cards.module.css";
import { CollectionCard } from "./collection-card";

interface CollectionMobileCarouselProps {
  readonly collections: readonly GalleryCollectionItem[];
  readonly isDark: boolean;
  readonly onOpenLightbox: (collection: GalleryCollectionItem, photoIndex: number) => void;
}

export function CollectionMobileCarousel({ collections, isDark, onOpenLightbox }: Readonly<CollectionMobileCarouselProps>) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    const step = el.scrollWidth / Math.max(1, collections.length);
    const next = Math.min(collections.length - 1, Math.max(0, Math.round(el.scrollLeft / step)));
    if (next !== activeSlide) setActiveSlide(next);
  };

  const scrollToSlide = (index: number) => {
    setActiveSlide(index);
    (trackRef.current?.children[index] as HTMLElement | undefined)?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  const getPillCls = (active: boolean) =>
    active ? (isDark ? "bg-[#CA8522] text-stone-950 border-[#CA8522]" : "bg-[#1D4734] text-white border-[#1D4734]") : (isDark ? "border-stone-700 text-stone-300" : "border-[#DED7CA] text-stone-700 bg-white/70");

  return (
    <div className="flex w-full flex-col items-center gap-5 lg:hidden">
      <div role="tablist" aria-label="Gallery collections" className="flex flex-wrap items-center justify-center gap-2 px-4">
        {collections.map((col, idx) => (
          <button key={col.id} role="tab" aria-selected={idx === activeSlide} type="button" onClick={() => scrollToSlide(idx)} className={`cursor-pointer rounded-full border px-4 py-1.5 font-[family-name:var(--font-dm-sans)] text-xs font-semibold tracking-wide transition-all duration-200 ${getPillCls(idx === activeSlide)}`}>{col.title}</button>
        ))}
      </div>
      <div ref={trackRef} onScroll={handleScroll} className={`${styles.snapTrack} w-full`}>
        {collections.map((col) => <div key={col.id} className={`${styles.snapItem} flex justify-center`}><CollectionCard collection={col} isWideCard={false} isDark={isDark} onOpenLightbox={onOpenLightbox} /></div>)}
      </div>
    </div>
  );
}
