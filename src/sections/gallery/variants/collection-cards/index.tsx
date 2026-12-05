"use client";

// Single responsibility: Isolated Collection Cards gallery variant orchestrator (adaptive 2/3-col + mobile snap).

import { useCallback, useState } from "react";
import type { SectionRendererProps } from "@/types";
import { GALLERY_DEFAULT_CONFIG, type GalleryCollectionItem, type GalleryConfig } from "../../schema";
import { CollectionCard } from "./components/collection-card";
import { CollectionHeader } from "./components/collection-header";
import { CollectionLightbox } from "./components/collection-lightbox";
import { CollectionMobileCarousel } from "./components/collection-mobile-carousel";
import type { CollectionLightboxState } from "./hooks/use-collection-lightbox";
import styles from "./styles/collection-cards.module.css";

export function CollectionCardsGallery({ config, theme, surface, resolvedTokens }: Readonly<SectionRendererProps<GalleryConfig>>) {
  const merged = { ...GALLERY_DEFAULT_CONFIG, ...config };
  const collections = merged.collections?.length ? merged.collections : GALLERY_DEFAULT_CONFIG.collections;
  const isTwoColumn = collections.length <= 2;
  const isAccent = surface === "accent";
  const isDark = isAccent || surface === "dark" || (surface !== "light" && theme.id === "midnight-dark");
  const sectionBg = isAccent ? resolvedTokens.bg : isDark ? "#09090b" : "#F5F2EA";
  const [lightbox, setLightbox] = useState<CollectionLightboxState | null>(null);

  const openLightbox = useCallback((collection: GalleryCollectionItem, index: number) => setLightbox({ collection, index }), []);
  const stepLightbox = useCallback((delta: -1 | 1) => setLightbox((prev) => (prev ? { ...prev, index: (prev.index + delta + prev.collection.photos.length) % prev.collection.photos.length } : null)), []);
  const selectLightboxIndex = useCallback((index: number) => setLightbox((prev) => (prev ? { ...prev, index } : null)), []);

  return (
    <section aria-label="Project Gallery Collection" style={{ backgroundColor: sectionBg }} className={`${styles.section} relative w-full py-16 transition-colors duration-300 lg:px-8 lg:py-24`}>
      <div className="mx-auto flex w-full max-w-[1112px] flex-col items-center gap-10 lg:gap-14">
        <CollectionHeader title={merged.title} subtitle={merged.subtitle} isDark={isDark} />
        <CollectionMobileCarousel collections={collections} isDark={isDark} onOpenLightbox={openLightbox} />
        <div className={`hidden w-full place-items-center gap-8 lg:grid lg:gap-10 ${isTwoColumn ? "lg:grid-cols-2" : "lg:grid-cols-3"}`}>
          {collections.map((col) => <CollectionCard key={col.id} collection={col} isWideCard={isTwoColumn} isDark={isDark} onOpenLightbox={openLightbox} />)}
        </div>
      </div>
      <CollectionLightbox state={lightbox} onClose={() => setLightbox(null)} onStep={stepLightbox} onSelectIndex={selectLightboxIndex} />
    </section>
  );
}
