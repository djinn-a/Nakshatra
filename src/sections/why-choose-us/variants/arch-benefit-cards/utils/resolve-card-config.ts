// Single responsibility: Backward-safe config merger for ArchBenefitCardsWhyChooseUs.
import { WHY_CHOOSE_US_DEFAULT_CONFIG, type WhyChooseUsCardItem, type WhyChooseUsConfig } from "../../../schema";

const DEFAULT_ARCH_CARDS: readonly WhyChooseUsCardItem[] = [
  { id: "flexible-performance", number: "01", title: "Flexible Film Performance", description: "Our films offer balanced flexibility for applications requiring adaptable material, practical handling and reliable coverage.", imageSrc: "/assets/images/cliffside-glass-pavilion.webp" },
  { id: "moisture-protection", number: "02", title: "Moisture Protection Properties", description: "Engineered barrier grades help protect packaged goods and materials from moisture during storage and handling.", imageSrc: "/assets/images/green-institutional-campus.webp" },
  { id: "size-options", number: "03", title: "Multiple Size Options", description: "Discuss required thickness, width and roll length with our team to identify suitable available specifications.", imageSrc: "/assets/images/minimalist-courtyard-home.webp" },
  { id: "industry-applications", number: "04", title: "Industry Specific Applications", description: "Built to serve packaging, agriculture, construction and industrial uses with tailored covering and protection needs.", imageSrc: "/assets/images/scenic-foothills-highway.webp" },
];

export function resolveArchCardsConfig(config: WhyChooseUsConfig) {
  const c = { ...WHY_CHOOSE_US_DEFAULT_CONFIG, ...config };
  const isDefaultHeading = !c.heading || c.heading === WHY_CHOOSE_US_DEFAULT_CONFIG.heading;
  const hasCustomCards = Array.isArray(config.cards) && config.cards.length > 0 && config.cards[0]?.id !== WHY_CHOOSE_US_DEFAULT_CONFIG.cards[0]?.id;

  return {
    eyebrow: c.eyebrow || "Why Choose Us",
    heading: isDefaultHeading ? "Why Choose Our LDPE Films?" : c.heading,
    cards: hasCustomCards ? c.cards : DEFAULT_ARCH_CARDS,
  };
}
