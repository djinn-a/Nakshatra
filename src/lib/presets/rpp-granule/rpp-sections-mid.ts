// Single responsibility: Sections 4-5 (Why Choose Us, Get Started CTA) for r-PP Granule preset.
import type { PagePresetItem } from "@/types";

export const RPP_MID_SECTION_ITEMS: PagePresetItem[] = [
  {
    sectionTypeId: "why-choose-us",
    variantId: "granule-why-us",
    surface: "inherit",
    configOverrides: {
      eyebrow: "Why Choose Us",
      heading: "Why Choose Our r-PP Granules?",
      cards: [
        { id: "recycled-feedstock", number: "01", title: "Recycled Material Feedstock", description: "Made from post-industrial plastic waste, supporting material recovery for suitable manufacturing applications.", imageSrc: "/assets/granules/r-pp-granule.webp" },
        { id: "processing-versatility", number: "02", title: "Processing Versatility", description: "Suitable grades support injection moulding, extrusion, plastic conversion and related manufacturing processes.", imageSrc: "/assets/granules/hdpe-granule.webp" },
        { id: "application-range", number: "03", title: "Application Range", description: "Consider r-PP for containers, household products, furniture, packaging and selected industrial components.", imageSrc: "/assets/granules/ldpe-granule.webp" },
        { id: "grade-guidance", number: "04", title: "Grade-Specific Guidance", description: "Discuss your application with us to confirm grade suitability and supply options.", imageSrc: "/assets/granules/abs-granule.webp" },
      ],
    },
  },
  {
    sectionTypeId: "cta",
    variantId: "product-get-started",
    surface: "inherit",
    configOverrides: {
      eyebrowText: "GET STARTED",
      titleDesktop: "Let's Build Stronger Infrastructure Together Contact Our Experts!",
      titleMobile: "Let's Build Stronger Infrastructure Together Contact Our Experts!",
      ctaText: "Request a Quote",
      ctaHref: "/contactus",
      bgImageDesktopSrc: "/assets/granules/rpp/get-started-desktop.webp",
      bgImageMobileSrc: "/assets/granules/rpp/get-started-mobile.webp",
    },
  },
];
