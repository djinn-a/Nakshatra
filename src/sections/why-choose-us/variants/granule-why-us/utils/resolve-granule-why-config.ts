// Single responsibility: Backward-safe config resolver for GranuleWhyUs variant.
import { WHY_CHOOSE_US_DEFAULT_CONFIG, type WhyChooseUsCardItem, type WhyChooseUsConfig } from "../../../schema";

const DEFAULT_GRANULE_CARDS: readonly WhyChooseUsCardItem[] = [
  { id: "strength-products", number: "01", title: "Strength For Products", description: "HDPE's strength and rigidity make it suitable for many durable plastic applications.", imageSrc: "/assets/granules/hdpe-granule.webp" },
  { id: "processing-versatility", number: "02", title: "Processing Versatility", description: "Suitable HDPE grades can be used in extrusion, injection moulding and blow moulding.", imageSrc: "/assets/granules/ldpe-granule.webp" },
  { id: "application-potential", number: "03", title: "Broad Application Potential", description: "HDPE granules can serve pipes, containers, packaging and selected industrial plastic products.", imageSrc: "/assets/granules/r-pp-granule.webp" },
  { id: "grade-selection", number: "04", title: "Grade-Based Selection", description: "Discuss your end product and processing needs with us to identify suitable options.", imageSrc: "/assets/granules/abs-granule.webp" },
];

export function resolveGranuleWhyConfig(config: WhyChooseUsConfig) {
  const c = { ...WHY_CHOOSE_US_DEFAULT_CONFIG, ...config };
  const isDefaultHeading = !c.heading || c.heading === WHY_CHOOSE_US_DEFAULT_CONFIG.heading;
  const hasCustomCards =
    Array.isArray(config.cards) &&
    config.cards.length > 0 &&
    config.cards[0]?.id !== WHY_CHOOSE_US_DEFAULT_CONFIG.cards[0]?.id;

  return {
    eyebrow: c.eyebrow || "Why Choose Us",
    heading: isDefaultHeading ? "Why Choose Our HDPE Granules?" : c.heading,
    cards: hasCustomCards ? c.cards : DEFAULT_GRANULE_CARDS,
  };
}
