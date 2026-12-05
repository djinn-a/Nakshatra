import type { SectionField } from "@/types";

export const WHY_CHOOSE_US_FIELDS: readonly SectionField[] = [
  { key: "eyebrow", label: "Eyebrow Label", type: "text", required: true },
  { key: "heading", label: "Section Heading", type: "text", required: true },
  { key: "description", label: "Section Description", type: "textarea", required: true },
  {
    key: "cards",
    label: "Value Proposition Cards",
    type: "item-list",
    minItems: 1,
    maxItems: 6,
    itemFields: [
      { key: "number", label: "Watermark Number", type: "text", required: true },
      { key: "title", label: "Card Title", type: "text", required: true },
      { key: "description", label: "Card Description", type: "textarea", required: true },
      { key: "imageSrc", label: "Background Image", type: "asset", required: true },
    ],
    defaultItem: {
      id: "pillar-new",
      number: "05",
      title: "Enduring Value & Trust",
      description: "Thoughtfully engineered spaces built with transparent standards and dependable long-term stewardship.",
      imageSrc: "/assets/images/sunlit-forest-estate.webp",
    },
  },
];
