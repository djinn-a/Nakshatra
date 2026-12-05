// Single responsibility: Brand-agnostic heading and 4-card editorial data using verified public assets.

import type { HarmonyCardItem } from "./harmony-deck.types";

export const HARMONY_HEADING = {
  title: "Living in Harmony",
  description:
    "People and nature are part of a greater whole. This belief shapes our perspective on life and inspires us to create meaningful environments that honour this connection and enrich the way we live.",
} as const;

export const HARMONY_CARDS: readonly HarmonyCardItem[] = [
  {
    id: "beyond-the-ordinary",
    chapter: "01",
    title: "Beyond the Ordinary",
    copy: "Guided by quiet unity, we see people, nature and place as interconnected, shaping meaningful destinations and\u00A0experiences.",
    image: "/assets/images/alpine-ridge-sunrise.webp",
    alt: "Sunlit alpine ridge overlooking a misty mountain valley at sunrise",
    side: "right",
  },
  {
    id: "thoughtful-approach",
    chapter: "02",
    title: "A Thoughtful Approach",
    copy: "Every destination is shaped by its surroundings, with careful consideration for nature, people and the experience of living\u00A0there.",
    image: "/assets/images/cliffside-glass-pavilion.webp",
    alt: "Architectural glass pavilion perched above serene morning hills",
    side: "left",
  },
  {
    id: "balance-with-nature",
    chapter: "03",
    title: "In Balance with Nature",
    copy: "Nature is not a backdrop; it is integral to how every destination is\u00A0envisioned.",
    image: "/assets/images/terrace-lounge-sunset.webp",
    alt: "Stone terrace lounge opening into panoramic mountain forest views at sunset",
    side: "right",
  },
  {
    id: "lasting-perspective",
    chapter: "04",
    title: "A Lasting Perspective",
    copy: "Creating with care today, keeping in mind the value a place holds for generations to\u00A0come.",
    image: "/assets/images/cedar-ridge-overlook.webp",
    alt: "Elevated cedar ridge overlook framed by evergreens and golden dusk light",
    side: "left",
  },
] as const;
