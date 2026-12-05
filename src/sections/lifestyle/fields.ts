import type { SectionField } from "@/types";

export const LIFESTYLE_FIELDS: readonly SectionField[] = [
  { key: "tag", label: "Eyebrow Tag", type: "text", required: true },
  { key: "titleLine1", label: "Heading Line 1", type: "text", required: true },
  { key: "titleLine2", label: "Heading Line 2", type: "text" },
  { key: "description", label: "Intro Description", type: "textarea" },
  {
    key: "items",
    label: "Editorial Difference Items",
    type: "item-list",
    minItems: 1,
    maxItems: 8,
    itemFields: [
      { key: "id", label: "Index Label", type: "text", required: true },
      { key: "title", label: "Item Heading", type: "text", required: true },
      { key: "description", label: "Item Description", type: "textarea", required: true },
    ],
  },
];
