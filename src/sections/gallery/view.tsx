import type { ComponentType } from "react";
import type { SectionRendererProps } from "@/types";
import type { GalleryConfig } from "./schema";
import { CollectionCardsGallery } from "./variants/collection-cards";
import { EditorialSpotlightGallery } from "./variants/editorial-spotlight";

const GALLERY_VARIANTS: Record<string, ComponentType<SectionRendererProps<GalleryConfig>>> = {
  "collection-cards": CollectionCardsGallery,
  "editorial-spotlight": EditorialSpotlightGallery,
};

export function GalleryView(props: SectionRendererProps<GalleryConfig>) {
  const Variant = GALLERY_VARIANTS[props.variantId] ?? CollectionCardsGallery;
  return <Variant {...props} />;
}
