import type { SectionField } from "@/types";

export const PRICING_FIELDS: readonly SectionField[] = [
  { key: "eyebrow", label: "Eyebrow Badge", type: "text" },
  { key: "subtitle", label: "Price Subtitle", type: "text", required: true },
  { key: "price", label: "Headline Price", type: "text", required: true },
  { key: "priceNote", label: "Price Caption", type: "text" },
  { key: "ctaLabel", label: "CTA Button Label", type: "text" },
  { key: "ctaHref", label: "CTA Link URL", type: "url" },
  { key: "heroImageSrc", label: "Background Photo", type: "asset", required: true },
  { key: "heroImageAlt", label: "Background Alt Text", type: "text" },
  {
    key: "specs",
    label: "Architectural Specs",
    type: "item-list",
    minItems: 1,
    maxItems: 6,
    defaultItem: { id: "spec-new", label: "Feature", value: "Included" },
    itemFields: [
      { key: "id", label: "Key", type: "text", required: true },
      { key: "label", label: "Label", type: "text", required: true },
      { key: "value", label: "Value", type: "text", required: true },
    ],
  },
];
