import { defineSection } from "@/lib/registry";
import { GALLERY_FIELDS } from "./fields";
import { GALLERY_DEFAULT_CONFIG, galleryConfigSchema } from "./schema";
import { resolveGallerySpec } from "./spec";

export const gallerySection = defineSection({
  id: "gallery",
  name: "Gallery",
  category: "gallery",
  description: "Multi-collection architectural photo galleries with consistent pure-CSS motion and accessible fullscreen lightboxes.",
  variants: [
    {
      id: "collection-cards",
      label: "Collection Cards",
      layoutSummary: "Adaptive 2/3-col collection cards with inline thumb strip, mobile scroll-snap carousel & lightbox",
    },
    {
      id: "editorial-spotlight",
      label: "Editorial Spotlight",
      layoutSummary: "Cinematic full-bleed active stage with category tabs, thumbnail filmstrip rail & fullscreen lightbox",
    },
  ],
  fields: GALLERY_FIELDS,
  configSchema: galleryConfigSchema,
  defaultConfig: GALLERY_DEFAULT_CONFIG,
  resolveSpec: resolveGallerySpec,
});
