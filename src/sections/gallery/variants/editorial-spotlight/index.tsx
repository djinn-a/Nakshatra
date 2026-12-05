"use client";

// Single responsibility: Isolated Editorial Spotlight gallery variant orchestrator (stage + tabs + filmstrip + lightbox).

import { useCallback, useState } from "react";
import type { SectionRendererProps } from "@/types";
import { GALLERY_DEFAULT_CONFIG, type GalleryConfig } from "../../schema";
import { SpotlightFilmstrip } from "./components/spotlight-filmstrip";
import { SpotlightHeader } from "./components/spotlight-header";
import { SpotlightLightbox } from "./components/spotlight-lightbox";
import { SpotlightStage } from "./components/spotlight-stage";
import type { SpotlightLightboxState } from "./hooks/use-spotlight-lightbox";
import styles from "./styles/spotlight-stage.module.css";

export function EditorialSpotlightGallery({ config, theme, surface, resolvedTokens }: Readonly<SectionRendererProps<GalleryConfig>>) {
  const merged = { ...GALLERY_DEFAULT_CONFIG, ...config };
  const collections = merged.collections?.length ? merged.collections : GALLERY_DEFAULT_CONFIG.collections;
  const isAccent = surface === "accent";
  const isDark = isAccent || surface === "dark" || (surface !== "light" && theme.id === "midnight-dark");
  const sectionBg = isAccent ? resolvedTokens.bg : isDark ? "#09090b" : "#F7F4ED";
  const [collectionIdx, setCollectionIdx] = useState(0);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [lightbox, setLightbox] = useState<SpotlightLightboxState | null>(null);

  const activeCollection = collections[collectionIdx] ?? collections[0];
  const activePhoto = activeCollection.photos[photoIdx] ?? activeCollection.photos[0];

  const selectCollection = useCallback((idx: number) => { setCollectionIdx(idx); setPhotoIdx(0); }, []);
  const stepPhoto = useCallback((delta: -1 | 1) => setPhotoIdx((prev) => (prev + delta + activeCollection.photos.length) % activeCollection.photos.length), [activeCollection.photos.length]);
  const stepLightbox = useCallback((delta: -1 | 1) => setLightbox((prev) => (prev ? { ...prev, index: (prev.index + delta + prev.collection.photos.length) % prev.collection.photos.length } : null)), []);

  return (
    <section aria-label="Editorial Spotlight Gallery" style={{ backgroundColor: sectionBg }} className={`${styles.section} relative w-full px-4 py-12 transition-colors duration-300 sm:px-6 lg:px-8 lg:py-14`}>
      <div className="mx-auto flex w-full max-w-[1140px] flex-col gap-5 sm:gap-6">
        <SpotlightHeader title={merged.title} subtitle={merged.subtitle} collections={collections} activeCollectionIndex={collectionIdx} isDark={isDark} onSelectCollection={selectCollection} />
        {activePhoto && <SpotlightStage photo={activePhoto} collectionTitle={activeCollection.title} photoIndex={photoIdx} totalPhotos={activeCollection.photos.length} isDark={isDark} onStep={stepPhoto} onOpenLightbox={() => setLightbox({ collection: activeCollection, index: photoIdx })} />}
        <SpotlightFilmstrip photos={activeCollection.photos} activeIndex={photoIdx} isDark={isDark} onSelectIndex={setPhotoIdx} />
      </div>
      <SpotlightLightbox state={lightbox} onClose={() => setLightbox(null)} onStep={stepLightbox} onSelectIndex={(idx) => setLightbox((prev) => (prev ? { ...prev, index: idx } : null))} />
    </section>
  );
}
