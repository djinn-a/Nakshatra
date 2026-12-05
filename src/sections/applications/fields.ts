import type { SectionField } from "@/types";

export const APPLICATIONS_FIELDS: readonly SectionField[] = [
  { key: "eyebrow", label: "Eyebrow Label", type: "text", required: true },
  { key: "title", label: "Section Heading", type: "text", required: true },
  { key: "description", label: "Description", type: "textarea", required: true },
  { key: "imageSrc", label: "Showcase Image", type: "asset", required: true },
  { key: "imageAlt", label: "Showcase Image Alt", type: "text", required: true },
  {
    key: "applications",
    label: "Application Items",
    type: "item-list",
    minItems: 2,
    maxItems: 8,
    itemFields: [
      { key: "id", label: "Index Number", type: "text", required: true },
      { key: "title", label: "Title", type: "text", required: true },
      { key: "description", label: "Description", type: "textarea", required: true },
    ],
    defaultItem: {
      id: "05",
      title: "Commercial Networks",
      description: "Reliable piping performance across commercial complexes and utility corridors.",
    },
  },
];
