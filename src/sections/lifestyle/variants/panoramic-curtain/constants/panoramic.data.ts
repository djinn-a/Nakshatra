// Single responsibility: Default header copy, panorama asset path, and sequential 4-row scroll windows.

import type { PanoramicCardItem } from "./panoramic.types";

export const PANORAMIC_HEADER = {
  headingLine1: "More to Life.",
  headingLine2: "More to Experience.",
  subheading:
    "Life is shaped by the choices we make, the experiences we embrace and the connections we build. Our vision is to bring these elements together in ways that make living more fulfilling and meaningful.",
  panoramaSrc: "/assets/images/stone-poolside-sanctuary.webp",
} as const;

export const PANORAMIC_DEFAULT_CARDS: readonly PanoramicCardItem[] = [
  {
    id: "place-to-belong",
    index: 0,
    title: "A Place to Belong",
    description: "A sense of connection with the surroundings, where life feels more in tune with what matters.",
    iconKey: "home",
    scrollStart: 0.02,
    scrollEnd: 0.25,
  },
  {
    id: "moments-that-matter",
    index: 1,
    title: "Moments That Matter",
    description: "Experiences that bring people together, create lasting memories and make time feel more meaningful.",
    iconKey: "sparkles",
    scrollStart: 0.25,
    scrollEnd: 0.48,
  },
  {
    id: "deeper-connection",
    index: 2,
    title: "A Deeper Connection",
    description: "A closer relationship with nature, our surroundings and the things that give life a greater sense of balance.",
    iconKey: "trees",
    scrollStart: 0.48,
    scrollEnd: 0.71,
  },
  {
    id: "value-that-endures",
    index: 3,
    title: "Value That Endures",
    description: "Looking beyond the present to create lasting significance, meaningful ownership and possibilities for generations to come.",
    iconKey: "landmark",
    scrollStart: 0.71,
    scrollEnd: 0.94,
  },
];
