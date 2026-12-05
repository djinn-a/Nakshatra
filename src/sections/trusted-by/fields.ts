import type { SectionField } from "@/types";

export const TRUSTED_BY_FIELDS: readonly SectionField[] = [
  { key: "heading", label: "Section Heading", type: "text", required: true },
  { key: "logoName", label: "Partner Logo Alt Name", type: "text", required: true },
  { key: "speedSeconds", label: "Loop Speed (seconds)", type: "text" },
  { key: "repeatPerSequence", label: "Logos Per Sequence", type: "text" },
];
