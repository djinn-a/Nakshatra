"use client";

// Single responsibility: Accessible native <dialog> lightbox with thumbnail filmstrip for collection-cards.

import { useRef } from "react";
import { X } from "lucide-react";
import { useCollectionLightbox, type CollectionLightboxState } from "../hooks/use-collection-lightbox";
import styles from "../styles/collection-lightbox.module.css";
import { CollectionChevronIcon } from "./collection-icons";

interface CollectionLightboxProps {
  readonly state: CollectionLightboxState | null;
  readonly onClose: () => void;
  readonly onStep: (delta: -1 | 1) => void;
  readonly onSelectIndex: (index: number) => void;
}

export function CollectionLightbox({ state, onClose, onStep, onSelectIndex }: Readonly<CollectionLightboxProps>) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { handleBackdropClick } = useCollectionLightbox(dialogRef, state, onStep);
  const photo = state ? state.collection.photos[state.index] : null;
  const counter = state ? `${String(state.index + 1).padStart(2, "0")} / ${String(state.collection.photos.length).padStart(2, "0")}` : "";

  return (
    <dialog ref={dialogRef} aria-label={state ? `${state.collection.title} Gallery` : "Gallery"} onClose={onClose} onClick={handleBackdropClick} className={styles.dialog}>
      {state && photo && (
        <div className="flex flex-col gap-3 rounded-[24px] border border-white/15 bg-stone-950/95 p-4 text-white shadow-2xl sm:p-5">
          <div className="flex items-center justify-between px-1">
            <span className="font-[family-name:var(--font-playfair)] text-lg font-semibold sm:text-xl">{state.collection.title} · {counter}</span>
            <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close gallery" className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 active:scale-95"><X className="size-5" /></button>
          </div>
          <div className="relative h-[min(56dvh,500px)] w-full overflow-hidden rounded-[16px] bg-black/50">
            <img key={photo.id} src={photo.src} alt={photo.alt} className="size-full object-contain" />
          </div>
          <div className="flex items-center justify-between gap-3">
            <button type="button" onClick={() => onStep(-1)} aria-label="Previous photo" className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 transition hover:bg-white/15 active:scale-95"><CollectionChevronIcon direction="left" /></button>
            <p className="line-clamp-2 text-center font-[family-name:var(--font-dm-sans)] text-xs text-white/80 sm:text-sm">{photo.alt}</p>
            <button type="button" onClick={() => onStep(1)} aria-label="Next photo" className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#CA8522] text-stone-950 transition hover:bg-[#D99632] active:scale-95"><CollectionChevronIcon direction="right" /></button>
          </div>
          <div className="flex items-center justify-center gap-2 overflow-x-auto pt-1">
            {state.collection.photos.map((item, idx) => (
              <button key={item.id} type="button" onClick={() => onSelectIndex(idx)} aria-label={`View photo ${idx + 1}`} className={`h-12 w-16 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition ${idx === state.index ? "border-[#CA8522] opacity-100" : "border-transparent opacity-55 hover:opacity-90"}`}><img src={item.src} alt={item.alt} className="size-full object-cover" /></button>
            ))}
          </div>
        </div>
      )}
    </dialog>
  );
}
