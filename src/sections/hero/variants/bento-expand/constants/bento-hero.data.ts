// Single responsibility: Brand-neutral luxury estate defaults and local WebP assets for hero:bento-expand.

export interface BentoSideCard {
  readonly id: string;
  readonly title: string;
  readonly image: string;
  readonly alt: string;
}

export const BENTO_HERO_DATA = {
  titleLine1: "Made for a",
  titleLine2: "Different Pace of Life",
  description:
    "We believe a place should offer more than an address; it should shape how life is experienced. Thoughtful design, distinctive destinations, and nature come together to create spaces for meaningful living.",
  mainImage: "/assets/images/timber-forest-villa.webp",
  mainAlt: "Timber forest villa nestled in woodland surroundings",
  leftCards: [
    {
      id: "wilderness",
      title: "The Wilderness",
      image: "/assets/images/woodland-canopy-path.webp",
      alt: "Sunlit woodland canopy path",
    },
    {
      id: "architecture",
      title: "The Architecture",
      image: "/assets/images/foothills-residential-villa.webp",
      alt: "Foothills architectural villa",
    },
  ] satisfies readonly BentoSideCard[],
  rightCards: [
    {
      id: "experience",
      title: "The Experience",
      image: "/assets/images/stone-poolside-sanctuary.webp",
      alt: "Stone poolside sanctuary lounge",
    },
    {
      id: "tranquillity",
      title: "The Tranquillity",
      image: "/assets/images/misty-mountain-lake.webp",
      alt: "Misty mountain lake at dawn",
    },
  ] satisfies readonly BentoSideCard[],
} as const;
