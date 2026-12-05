// Single responsibility: Backward-safe merge of FaqConfig with SplitCardAccordionFaq defaults.
import { FAQ_DEFAULT_CONFIG, type FaqConfig } from "../../../schema";
import { SPLIT_FAQ_DEFAULTS, type SplitFaqItemData } from "../constants/split-faq-defaults";

export function resolveSplitFaqConfig(config: FaqConfig) {
  const c = { ...FAQ_DEFAULT_CONFIG, ...config };
  const isDefaultHeading = !c.heading || c.heading === FAQ_DEFAULT_CONFIG.heading;
  const isDefaultSub = !c.subtitle || c.subtitle === FAQ_DEFAULT_CONFIG.subtitle;
  const isDefaultItems =
    !Array.isArray(c.items) ||
    c.items.length === 0 ||
    c.items[0]?.question === FAQ_DEFAULT_CONFIG.items[0]?.question;

  const items: readonly SplitFaqItemData[] = isDefaultItems
    ? SPLIT_FAQ_DEFAULTS.items
    : c.items.map((item, idx) => ({ id: `faq-item-${idx}`, question: item.question, answer: item.answer }));

  return {
    eyebrow: c.eyebrow || SPLIT_FAQ_DEFAULTS.eyebrow,
    heading: isDefaultHeading ? SPLIT_FAQ_DEFAULTS.heading : c.heading,
    description: isDefaultSub ? SPLIT_FAQ_DEFAULTS.description : c.subtitle ?? SPLIT_FAQ_DEFAULTS.description,
    ctaText: SPLIT_FAQ_DEFAULTS.ctaText,
    ctaLink: SPLIT_FAQ_DEFAULTS.ctaLink,
    items,
  };
}
