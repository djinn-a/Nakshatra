// Single responsibility: Brand-neutral data & defaults for the Related Projects variant.

export interface RelatedProjectItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly pills: readonly string[];
  readonly ctaLabel: string;
  readonly comingSoon?: boolean;
}

export const RELATED_HEADER_DEFAULT = "Explore Other Projects";

export const RELATED_BUTTON_SHADOW =
  "0 10px 24px -6px rgba(0, 0, 0, 0.35), 0 2px 6px rgba(0, 0, 0, 0.2)";

export const RELATED_PROJECT_ITEMS: readonly RelatedProjectItem[] = [
  {
    id: "timber-forest-enclave",
    title: "Timber Forest Enclave",
    description:
      "A thoughtfully planned plotted sanctuary offering the ideal balance of old-growth nature, seamless connectivity, and lasting generational value.",
    imageSrc: "/assets/images/aerial-green-meadow-plots.webp",
    imageAlt: "Aerial view of verdant plotted estate meadows surrounded by foothills",
    pills: ["Plotted Estate", "Foothills"],
    ctaLabel: "Explore Now",
  },
  {
    id: "sanctuary-stone-resort",
    title: "Sanctuary Stone Resort",
    description:
      "An intimate wilderness retreat crafted for slow mornings, tranquil poolside lounges, and curated botanical hospitality.",
    imageSrc: "/assets/images/stone-poolside-sanctuary.webp",
    imageAlt: "Stone poolside sanctuary nestled inside lush forest greenery",
    pills: ["Hospitality", "Coming Soon"],
    ctaLabel: "Explore Now",
    comingSoon: true,
  },
];
