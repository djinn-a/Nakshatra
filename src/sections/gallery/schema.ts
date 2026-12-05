import { z } from "zod";

export const galleryPhotoSchema = z.object({
  id: z.string().min(1),
  src: z.string().min(1),
  alt: z.string().min(1),
});

export const galleryCollectionSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  photos: z.array(galleryPhotoSchema).min(2).max(12),
});

export const galleryConfigSchema = z.object({
  title: z.string().min(1),
  subtitle: z.string(),
  collections: z.array(galleryCollectionSchema).min(2).max(4),
});

export type GalleryPhotoItem = z.infer<typeof galleryPhotoSchema>;
export type GalleryCollectionItem = z.infer<typeof galleryCollectionSchema>;
export type GalleryConfig = z.infer<typeof galleryConfigSchema>;

export const GALLERY_DEFAULT_CONFIG: GalleryConfig = {
  title: "Explore Our Collection",
  subtitle: "A curated visual walk through architecture, arrival courts, and sunlit green avenues crafted for enduring calm.",
  collections: [
    {
      id: "exterior",
      title: "Exterior",
      photos: [
        { id: "ext-1", src: "/assets/images/foothills-residential-villa.webp", alt: "Contemporary limestone villa facade framed by warm dusk lighting" },
        { id: "ext-2", src: "/assets/images/minimalist-courtyard-home.webp", alt: "Sunlit courtyard pavilion with reflection pool and manicured lawn" },
        { id: "ext-3", src: "/assets/images/cliffside-glass-pavilion.webp", alt: "Open glass verandah blending indoor lounge with garden terraces" },
        { id: "ext-4", src: "/assets/images/terrace-lounge-sunset.webp", alt: "Architectural estate elevation with cantilevered roof and palms" },
      ],
    },
    {
      id: "plots",
      title: "Plots & Landscape",
      photos: [
        { id: "plt-1", src: "/assets/images/aerial-green-meadow-plots.webp", alt: "Golden-hour tree-lined boulevard across freehold residential plots" },
        { id: "plt-2", src: "/assets/images/sunlit-forest-estate.webp", alt: "Private landscaped enclave with wide internal roads and greenery" },
        { id: "plt-3", src: "/assets/images/woodland-canopy-path.webp", alt: "Demarcated estate avenues bordered by native shade trees" },
      ],
    },
  ],
};
