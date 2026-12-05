// Single responsibility: Sections 1-3 (Hero, About, Technical Specs) for r-PP Granule preset.
import type { PagePresetItem } from "@/types";

export const RPP_TOP_SECTION_ITEMS: PagePresetItem[] = [
  {
    sectionTypeId: "hero",
    variantId: "granule-product-hero",
    surface: "inherit",
    configOverrides: {
      heroTitle: "r-PP Granule",
      visionBody:
        "Our recycled polypropylene granules support injection moulding, extrusion and production of practical plastic components across automotive, packaging and industrial applications.",
      imageUrl: "/assets/granules/rpp/hero-banner.webp",
      srSummary: "r-PP Granule recycled polypropylene granules for manufacturing.",
    },
  },
  {
    sectionTypeId: "about",
    variantId: "about-product",
    surface: "inherit",
    configOverrides: {
      badgeLabel: "r-PP Granule",
      heading: "Recycled Polypropylene for Manufacturing",
      supportingText:
        "We produce r-PP granules from post-industrial plastic waste for injection moulding, extrusion and plastic conversion. Depending on grade, they serve containers, household goods, furniture, packaging and industrial components. Contact us to discuss your material requirements and intended production process.",
      bannerImage: "/assets/granules/rpp/about-product.avif",
    },
  },
  {
    sectionTypeId: "technical-specs",
    variantId: "diagram-showcase",
    surface: "inherit",
    configOverrides: {
      eyebrow: "Technical Details",
      title: "Product Specifications",
      description:
        "Explore the technical specifications of Yash Poly Pipes products, crafted with a focus on quality, durability,\nand reliable performance. Discover detailed product information, material properties, dimensions, and key\nspecifications to understand the features and capabilities of our diverse product range.",
      visualMode: "placeholder",
      placeholderLabel: "r-PP Granule technical specification diagram coming soon",
      imageAlt: "r-PP granule technical specification diagram",
    },
  },
];
