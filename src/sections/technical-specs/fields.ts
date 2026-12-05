import type { SectionField } from "@/types";

export const TECHNICAL_SPECS_FIELDS: readonly SectionField[] = [
  { key: "eyebrow", label: "Eyebrow Label", type: "text", required: true },
  { key: "title", label: "Section Heading", type: "text", required: true },
  { key: "description", label: "Description", type: "textarea", required: true },
  { key: "visualMode", label: "Visual Mode (images | placeholder)", type: "text" },
  { key: "desktopImageSrc", label: "Desktop Diagram Image", type: "asset", required: true },
  { key: "mobileImageSrc", label: "Mobile Diagram Image", type: "asset", required: true },
  { key: "imageAlt", label: "Diagram Alt Text", type: "text", required: true },
  { key: "placeholderLabel", label: "Placeholder Label", type: "text" },
];
