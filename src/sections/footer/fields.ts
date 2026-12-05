import type { SectionField } from "@/types";

export const FOOTER_FIELDS: readonly SectionField[] = [
  { key: "brandName", label: "Brand Name", type: "text", required: true },
  { key: "logoUrl", label: "Optional Logo URL", type: "asset" },
  { key: "description", label: "Brand Description", type: "textarea", required: true },
  { key: "backdropImageUrl", label: "Backdrop Image", type: "asset", required: true },
  { key: "companyHeading", label: "Quick Links Heading", type: "text", required: true },
  {
    key: "companyLinks", label: "Quick Links", type: "item-list", minItems: 1, maxItems: 8,
    itemFields: [{ key: "label", label: "Label", type: "text", required: true }, { key: "href", label: "URL", type: "text", required: true }],
    defaultItem: { label: "Journal", href: "#journal" },
  },
  { key: "hoursHeading", label: "Hours Heading", type: "text", required: true },
  {
    key: "hours", label: "Opening Hours", type: "item-list", minItems: 1, maxItems: 6,
    itemFields: [{ key: "label", label: "Days", type: "text", required: true }, { key: "value", label: "Hours", type: "text", required: true }],
    defaultItem: { label: "Holidays :", value: "By Appointment" },
  },
  { key: "locationHeading", label: "Contact Heading", type: "text", required: true },
  {
    key: "addresses", label: "Contact & Locations", type: "item-list", minItems: 1, maxItems: 6,
    itemFields: [
      { key: "label", label: "Label", type: "text", required: true },
      { key: "address", label: "Value / Address", type: "textarea", required: true },
      { key: "iconType", label: "Icon (phone | email | location)", type: "text", required: true },
      { key: "href", label: "Optional Link (tel:/mailto:)", type: "text" },
    ],
    defaultItem: { label: "Office", address: "18 Cedar Terrace, New Delhi 110016", iconType: "location" },
  },
  { key: "newsletterHeading", label: "Newsletter Heading", type: "text", required: true },
  { key: "newsletterPlaceholder", label: "Email Placeholder", type: "text", required: true },
  { key: "newsletterButtonText", label: "Subscribe Button", type: "text", required: true },
  { key: "socialsHeading", label: "Socials Heading", type: "text", required: true },
  {
    key: "socials", label: "Social Links", type: "item-list", minItems: 1, maxItems: 6,
    itemFields: [
      { key: "label", label: "Network Label", type: "text", required: true },
      { key: "href", label: "Profile URL", type: "url", required: true },
      { key: "iconType", label: "Icon (instagram | facebook | linkedin | x)", type: "text", required: true },
    ],
    defaultItem: { id: "x", label: "X", href: "https://x.com", iconType: "x" },
  },
  { key: "copyrightText", label: "Copyright Text", type: "text", required: true },
];
