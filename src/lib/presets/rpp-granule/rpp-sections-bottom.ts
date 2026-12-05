// Single responsibility: Sections 6-7 (Applications, FAQ) for r-PP Granule preset.
import type { PagePresetItem } from "@/types";

export const RPP_BOTTOM_SECTION_ITEMS: PagePresetItem[] = [
  {
    sectionTypeId: "applications",
    variantId: "split-numbered-grid",
    surface: "inherit",
    configOverrides: {
      eyebrow: "Why It Works",
      title: "Where Recycled Polypropylene Works",
      description:
        "Depending on grade and product requirements, r-PP granules can be converted into useful components through established plastic manufacturing processes.",
      imageSrc: "/assets/granules/rpp/applications-showcase.webp",
      imageAlt: "Industrial Applications",
      applications: [
        { id: "01", title: "Injection Moulding", description: "Suitable r-PP grades can be moulded into shaped parts for household goods, furniture and selected industrial products." },
        { id: "02", title: "Plastic Extrusion", description: "Appropriate recycled polypropylene grades can feed extrusion processes that form continuous profiles and other plastic products." },
        { id: "03", title: "Containers and Packaging", description: "Selected grades may be used for containers and packaging products when material properties meet the intended application requirements." },
        { id: "04", title: "Automotive and Industry", description: "r-PP can serve selected automotive and industrial components when the chosen grade meets performance and processing specifications." },
      ],
    },
  },
  {
    sectionTypeId: "faq",
    variantId: "split-card-accordion",
    surface: "inherit",
    configOverrides: {
      eyebrow: "FAQ",
      heading: "Frequently Asked Question",
      subtitle: "Answers to common questions about r-PP granules, processing, applications, grades and sourcing.",
      items: [
        { question: "What are r-PP granules?", answer: "r-PP granules are recycled polypropylene pellets made from recovered plastic material and used as feedstock in plastic manufacturing." },
        { question: "What processes can use r-PP granules?", answer: "Depending on the grade, they can be used in injection moulding, extrusion and other plastic conversion processes." },
        { question: "What products can be made using r-PP?", answer: "Potential applications include containers, household products, furniture, packaging and selected industrial components, subject to grade suitability." },
        { question: "How do I choose the right r-PP grade?", answer: "Share your product, manufacturing process and material requirements with our team so we can discuss suitable available options." },
      ],
    },
  },
];
