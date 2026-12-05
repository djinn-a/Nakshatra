import type { SectionField } from "@/types";

export const GALLERY_FIELDS: readonly SectionField[] = [
  { key: "title", label: "Heading", type: "text", required: true },
  { key: "subtitle", label: "Subtitle", type: "textarea" },
  {
    key: "collections",
    label: "Gallery Collections",
    type: "item-list",
    minItems: 2,
    maxItems: 4,
    defaultItem: {
      id: "new-collection",
      title: "New Collection",
      photos: [
        { id: "photo-1", src: "/assets/images/foothills-residential-villa.webp", alt: "Architectural view" },
        { id: "photo-2", src: "/assets/images/minimalist-courtyard-home.webp", alt: "Courtyard view" },
      ],
    },
    itemFields: [
      { key: "title", label: "Collection Title", type: "text", required: true },
    ],
  },
];
