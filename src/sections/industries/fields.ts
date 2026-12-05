import type { SectionField } from "@/types";

export const INDUSTRIES_FIELDS: readonly SectionField[] = [
  { key: "eyebrow", label: "Eyebrow Label", type: "text", required: true },
  { key: "heading", label: "Section Heading", type: "text", required: true },
  { key: "description", label: "Section Description", type: "textarea", required: true },
  { key: "speedSeconds", label: "Marquee Loop Speed (seconds)", type: "text" },
  {
    key: "cards",
    label: "Industry Cards",
    type: "item-list",
    minItems: 1,
    maxItems: 12,
    itemFields: [
      { key: "title", label: "Card Title", type: "text", required: true },
      { key: "description", label: "Card Description", type: "textarea", required: true },
      { key: "iconType", label: "Icon Type (agriculture | infrastructure | telecom | industrial)", type: "text", required: true },
      { key: "imageSrc", label: "Card Image", type: "asset", required: true },
    ],
    defaultItem: {
      id: "industry-new",
      iconType: "industrial",
      title: "Commercial & Logistics",
      description: "Reliable infrastructure and material solutions built for modern commercial facilities and supply networks.",
      imageSrc: "/assets/images/sunlit-forest-estate.webp",
    },
  },
];
