// Single responsibility: Default HDPE Pipes FAQ copy & items for SplitCardAccordionFaq.

export interface SplitFaqItemData {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export const SPLIT_FAQ_DEFAULTS = {
  eyebrow: "FAQ",
  heading: "Frequently Asked Questions",
  description: "Find answers to common questions about HDPE pipes, their uses, specifications and ordering.",
  ctaText: "Request a Quote",
  ctaLink: "#contact",
  items: [
    {
      id: "faq-hdpe-uses",
      question: "What are HDPE pipes used for?",
      answer: "HDPE pipes are used for water supply, irrigation, industrial fluid transfer, sewage systems and infrastructure projects.",
    },
    {
      id: "faq-hdpe-vs-metal",
      question: "What makes HDPE pipes different from metal pipes?",
      answer: "Our HDPE pipes resist rust and corrosion, are relatively lightweight, and offer flexibility for practical installation.",
    },
    {
      id: "faq-hdpe-water-supply",
      question: "Are your HDPE pipes suitable for water supply?",
      answer: "Yes. We manufacture HDPE water supply pipes to IS 4984:2016, subject to the applicable product specifications.",
    },
    {
      id: "faq-hdpe-selection",
      question: "How do I choose the right HDPE pipe?",
      answer: "Consider the application, required diameter, operating pressure and installation conditions. Contact our team to discuss suitable specifications for your project.",
    },
  ] as readonly SplitFaqItemData[],
} as const;
