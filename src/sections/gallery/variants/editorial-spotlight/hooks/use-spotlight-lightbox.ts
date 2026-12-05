"use client";

import { useEffect, type MouseEvent, type RefObject } from "react";
import type { GalleryCollectionItem } from "../../../schema";

export interface SpotlightLightboxState {
  readonly collection: GalleryCollectionItem;
  readonly index: number;
}

export function useSpotlightLightbox(
  dialogRef: RefObject<HTMLDialogElement | null>,
  state: SpotlightLightboxState | null,
  onStep: (delta: -1 | 1) => void,
) {
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (state && !dialog.open) dialog.showModal();
    if (!state && dialog.open) dialog.close();
  }, [dialogRef, state]);

  useEffect(() => {
    if (!state) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); onStep(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); onStep(1); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [state, onStep]);

  const handleBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) dialogRef.current?.close();
  };

  return { handleBackdropClick };
}
