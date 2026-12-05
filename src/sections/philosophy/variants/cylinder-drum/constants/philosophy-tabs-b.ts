// Single responsibility: Pillars 04-05 data for philosophy:cylinder-drum.

import type { PhilosophyTabItem } from "./philosophy-types";

export const PHILOSOPHY_TABS_B: readonly PhilosophyTabItem[] = [
  {
    id: "distinct-experiences",
    indexLabel: "04",
    categoryTag: "EXPERIENCE",
    uspMetric: "VILLAS · PLOTS · HOSPITALITY",
    elevationLabel: "WAYS TO EXPERIENCE",
    title: "Distinct Experiences",
    description: "From private retreats to thoughtfully planned communities and hospitality, each offering creates a different way to experience the landscape.",
    segments: [
      { text: "From ", kind: "plain" },
      { text: "private retreats", kind: "serif" },
      { text: " to thoughtfully planned communities and hospitality, each offering creates ", kind: "plain" },
      { text: "a different way to experience the landscape", kind: "usp" },
      { text: ".", kind: "plain" },
    ],
    imageSrc: "/philosophy/distinct-experiences.svg",
    imageAlt: "Serene evening pool pavilion with candlelit stone deck and waterfall",
  },
  {
    id: "enduring-value",
    indexLabel: "05",
    categoryTag: "LEGACY",
    uspMetric: "A LONG-TERM VIEW",
    elevationLabel: "BUILT TO LAST",
    title: "Enduring Value",
    description: "We take a long-term view of the places we create, with an emphasis on thoughtful design, lasting experiences and meaningful connections.",
    segments: [
      { text: "We take a ", kind: "plain" },
      { text: "long-term view", kind: "metric" },
      { text: " of the places we create, with an emphasis on thoughtful design, ", kind: "plain" },
      { text: "lasting experiences and meaningful connections", kind: "serif" },
      { text: ".", kind: "plain" },
    ],
    imageSrc: "/philosophy/enduring-value.svg",
    imageAlt: "Luxury hillside terrace designed for timeless value",
  },
];
