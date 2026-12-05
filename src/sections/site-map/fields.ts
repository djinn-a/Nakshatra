import type { SectionField } from "@/types";

export const SITE_MAP_FIELDS: readonly SectionField[] = [
  { key: "title", label: "Heading", type: "text", required: true },
  { key: "subtitle", label: "Subtitle", type: "textarea" },
  { key: "mapImageSrc", label: "Master Site Map Image", type: "asset", required: true },
  { key: "mapImageAlt", label: "Map Alt Text", type: "text" },
  {
    key: "pills",
    label: "Feature Orbit Pills",
    type: "item-list",
    minItems: 2,
    maxItems: 6,
    defaultItem: {
      id: "sm-feature",
      label: "New Feature",
      icon: "plots",
      side: "left",
      slot: "leftTop",
    },
    itemFields: [
      { key: "label", label: "Pill Label", type: "text", required: true },
      { key: "icon", label: "Icon ID", type: "text", required: true },
      { key: "side", label: "Side (left/right)", type: "text", required: true },
      { key: "slot", label: "Orbit Slot", type: "text", required: true },
    ],
  },
];
