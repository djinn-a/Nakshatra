import type { SectionField } from "@/types";

export const HERO_FIELDS: readonly SectionField[] = [
  { key: "heroTitle", label: "Arch Title", type: "text", required: true },
  { key: "visionHeading", label: "Vision Heading", type: "text", required: true },
  { key: "visionBody", label: "Vision Body", type: "textarea" },
  { key: "imageUrl", label: "Background Sunrise Image URL", type: "asset" },
];
