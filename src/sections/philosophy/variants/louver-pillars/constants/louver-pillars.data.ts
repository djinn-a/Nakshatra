// Single responsibility: Brand-agnostic copy and 4-pillar geometry using verified public WebP assets.

import type { LouverPillarItem } from "./louver-pillars.types";

export const LOUVER_COPY = {
  heading: "Beyond Homes. A Way of Living.",
  description:
    "We believe living well is shaped by more than the places we inhabit. It comes from our connection with nature, the experiences we share and the meaning we find in our surroundings. Guided by quiet harmony, our vision brings together thoughtful design, a sense of belonging and lasting value.",
} as const;

export const LOUVER_PILLARS: readonly LouverPillarItem[] = [
  {
    id: "nature", title: "Nature", imageSrc: "/assets/images/misty-mountain-lake.webp",
    imageAlt: "Sunlit pine valley overlooking a serene mountain lake",
    imageAnchor: "top", imageLeftPx: -54, labelTopPx: 628, hasRightBorder: true,
  },
  {
    id: "architecture", title: "Architecture", imageSrc: "/assets/images/pine-valley-dusk-cabin.webp",
    imageAlt: "Timeless glass and stone mountain residence illuminated at dusk",
    imageAnchor: "bottom", imageLeftPx: -68, labelTopPx: 264, hasRightBorder: true,
  },
  {
    id: "experience", title: "Experience", imageSrc: "/assets/images/terrace-lounge-sunset.webp",
    imageAlt: "Intimate evening gathering on a mountain terrace at sunset",
    imageAnchor: "top", imageLeftPx: -61, labelTopPx: 564, hasRightBorder: true,
  },
  {
    id: "legacy", title: "Legacy", imageSrc: "/assets/images/sunlit-forest-estate.webp",
    imageAlt: "Sunlit forest sanctuary crafted for generations to come",
    imageAnchor: "bottom", imageLeftPx: -68, labelTopPx: 148, hasRightBorder: false,
  },
];
