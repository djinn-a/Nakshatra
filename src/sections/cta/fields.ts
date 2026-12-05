// Single responsibility: Editable Studio Inspector field descriptors for CTA section.
import type { SectionField } from "@/types";

export const CTA_FIELDS: readonly SectionField[] = [
  { key: "eyebrowText", label: "Eyebrow Label", type: "text", required: true },
  { key: "titleDesktop", label: "Desktop Heading", type: "text", required: true },
  { key: "titleMobile", label: "Mobile Heading", type: "text", required: true },
  { key: "descriptionDesktop", label: "Desktop Description", type: "textarea", required: true },
  { key: "descriptionMobile", label: "Mobile Description", type: "textarea", required: true },
  { key: "ctaText", label: "CTA Button Label", type: "text", required: true },
  { key: "ctaHref", label: "CTA Button Link", type: "url", required: true },
  { key: "bgImageDesktopSrc", label: "Desktop Banner Background", type: "asset", required: true },
  { key: "bgImageMobileSrc", label: "Mobile Banner Background", type: "asset", required: true },
  { key: "mockupImageSrc", label: "Phone Mockup Graphic", type: "asset", required: true },
  {
    key: "badges",
    label: "Floating Pill Badges (up to 3)",
    type: "item-list",
    minItems: 1,
    maxItems: 3,
    itemFields: [
      { key: "label", label: "Badge Label", type: "text", required: true },
      { key: "iconType", label: "Icon (irrigation | industrial | water-supply)", type: "text", required: true },
    ],
    defaultItem: { id: "badge-new", label: "Agriculture", iconType: "irrigation" },
  },
];
