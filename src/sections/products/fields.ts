// Single responsibility: Editable Studio Inspector field descriptors for Products section.
import type { SectionField } from "@/types";

export const PRODUCTS_FIELDS: readonly SectionField[] = [
  { key: "eyebrow", label: "Eyebrow Label", type: "text", required: true },
  { key: "heading", label: "Section Heading", type: "text", required: true },
  { key: "descriptionDesktop", label: "Desktop Description", type: "textarea", required: true },
  { key: "descriptionMobile", label: "Mobile Description", type: "textarea", required: true },
  {
    key: "products",
    label: "Product Cards",
    type: "item-list",
    minItems: 1,
    maxItems: 12,
    itemFields: [
      { key: "title", label: "Product Title", type: "text", required: true },
      { key: "description", label: "Description", type: "textarea", required: true },
      { key: "imageSrc", label: "Product Image", type: "asset", required: true },
      { key: "learnMoreHref", label: "Learn More Link", type: "url", required: true },
    ],
    defaultItem: {
      id: "product-new",
      title: "Multi-Layer Tarpaulin",
      description: "Heavy-duty UV-stabilized protective sheet engineered for all-weather outdoor coverage.",
      imageSrc: "/assets/tarpaulin/product-ldpe.webp",
      learnMoreHref: "#product-new",
    },
  },
];
