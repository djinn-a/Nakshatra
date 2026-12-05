import type { SectionField } from "@/types";

export const CONTACT_FIELDS: readonly SectionField[] = [
  { key: "sectionLabel", label: "ARIA / Section Label", type: "text", required: true },
  { key: "headingLine1", label: "Heading Line 1", type: "text", required: true },
  { key: "headingLine2", label: "Heading Line 2", type: "text", required: true },
  { key: "subtitle", label: "Reply Promise Subtitle", type: "textarea", required: true },
  { key: "phonePrefix", label: "Phone Prefix Text", type: "text", required: false },
  { key: "phoneDisplay", label: "Phone Display Number", type: "text", required: true },
  { key: "phoneHref", label: "Phone Link (tel:)", type: "text", required: true },
  { key: "formTitle", label: "Form Card Title", type: "text", required: true },
  { key: "submitLabel", label: "Submit Button Label", type: "text", required: true },
  { key: "backdropImageUrl", label: "Backdrop Image URL", type: "text", required: true },
  { key: "endpointUrl", label: "Optional POST Endpoint URL", type: "text", required: false },
];
