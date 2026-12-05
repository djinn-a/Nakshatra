// Single responsibility: Backward-safe merge of WhyChooseUsConfig with AngledBenefitCards defaults.
import { WHY_CHOOSE_US_DEFAULT_CONFIG, type WhyChooseUsConfig } from "../../../schema";
import { ANGLED_CARDS_DEFAULTS, type AngledBenefitCardData } from "../constants/angled-cards-defaults";

export function resolveAngledCardsConfig(config: WhyChooseUsConfig) {
  const c = { ...WHY_CHOOSE_US_DEFAULT_CONFIG, ...config };
  const isDefaultHeading = !c.heading || c.heading === WHY_CHOOSE_US_DEFAULT_CONFIG.heading;
  const isDefaultCards =
    !Array.isArray(c.cards) ||
    c.cards.length === 0 ||
    c.cards[0]?.id === WHY_CHOOSE_US_DEFAULT_CONFIG.cards[0]?.id;

  const cards: readonly AngledBenefitCardData[] = isDefaultCards
    ? ANGLED_CARDS_DEFAULTS.cards
    : c.cards.map((card, i) => ({
        id: card.id || `card-${i + 1}`,
        number: card.number || String(i + 1).padStart(2, "0"),
        title: card.title,
        description: card.description,
      }));

  return {
    eyebrow: c.eyebrow || ANGLED_CARDS_DEFAULTS.eyebrow,
    heading: isDefaultHeading ? ANGLED_CARDS_DEFAULTS.heading : c.heading,
    cards,
  };
}
