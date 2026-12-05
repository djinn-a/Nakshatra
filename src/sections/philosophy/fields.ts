import type { SectionField } from "@/types";

export const PHILOSOPHY_FIELDS: readonly SectionField[] = [
  { key: "badgeLabel", label: "ARIA / Section Label", type: "text", required: true },
  { key: "heading", label: "Heading", type: "text", required: true },
  { key: "eyebrowPrimary", label: "Manifesto Eyebrow Primary", type: "text", required: true },
  { key: "eyebrowSecondary", label: "Manifesto Eyebrow Secondary", type: "text", required: true },
  { key: "urbanMetric", label: "Urban Metric Badge", type: "text", required: true },
  { key: "sanctuaryMetric", label: "Sanctuary Metric Badge", type: "text", required: true },
  { key: "bridgeLabel", label: "Convergence Bridge Label", type: "text", required: true },
  { key: "description", label: "Editorial Narrative", type: "textarea", required: false },
];
