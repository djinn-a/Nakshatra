import type { SectionField } from "@/types";

export const NAVBAR_FIELDS: readonly SectionField[] = [
  { key: "categorySidebarHeading", label: "Mega-Menu Heading", type: "text", required: true },
  { key: "categorySidebarHref", label: "Mega-Menu Heading URL", type: "text" },
  { key: "learnMoreText", label: "Card Link Label", type: "text" },
];
