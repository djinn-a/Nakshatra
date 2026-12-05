import type { SectionField } from "@/types";

export const PROJECTS_FIELDS: readonly SectionField[] = [
  { key: "headingPrefix", label: "Heading Line 1", type: "text", required: true },
  { key: "headingAccent", label: "Fluid Ink Accent Line", type: "text", required: true },
  { key: "description", label: "Description", type: "textarea" },
  {
    key: "cards",
    label: "Lifestyle Slide Cards (5)",
    type: "item-list",
    minItems: 1,
    maxItems: 5,
    itemFields: [
      { key: "title", label: "Card Title", type: "text", required: true },
      { key: "subtitle", label: "Card Subtitle", type: "textarea" },
      { key: "imageSrc", label: "Card Image URL", type: "asset", required: true },
    ],
  },
];
