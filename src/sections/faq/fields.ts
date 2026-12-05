import type { SectionField } from "@/types";

export const FAQ_FIELDS: readonly SectionField[] = [
  { key: "eyebrow", label: "Eyebrow / Pill Label", type: "text" },
  { key: "showBadge", label: "Show Pill Badge", type: "boolean" },
  { key: "heading", label: "Heading", type: "text", required: true },
  { key: "subtitle", label: "Subtitle", type: "textarea" },
  {
    key: "items",
    label: "Questions",
    type: "item-list",
    minItems: 2,
    maxItems: 10,
    defaultItem: { question: "New question?", answer: "Clear concise answer." },
    itemFields: [
      { key: "question", label: "Question", type: "text", required: true },
      { key: "answer", label: "Answer", type: "textarea", required: true },
    ],
  },
];
