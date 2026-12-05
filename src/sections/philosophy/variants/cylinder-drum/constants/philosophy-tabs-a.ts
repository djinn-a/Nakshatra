// Single responsibility: Pillars 01-03 data for philosophy:cylinder-drum.

import type { PhilosophyTabItem } from "./philosophy-types";

export const PHILOSOPHY_TABS_A: readonly PhilosophyTabItem[] = [
  {
    id: "nature-integration", indexLabel: "01", categoryTag: "NATURE",
    uspMetric: "SETTING FIRST", elevationLabel: "LANDSCAPE LED", title: "Nature Integration",
    description: "Our approach begins with the setting, shaping places around the character of the surrounding landscape.",
    segments: [
      { text: "Our approach ", kind: "plain" }, { text: "begins with the setting", kind: "usp" },
      { text: ", shaping places around the character of the ", kind: "plain" }, { text: "surrounding landscape", kind: "serif" }, { text: ".", kind: "plain" },
    ],
    imageSrc: "/philosophy/nature-integration.svg",
    imageAlt: "Advaitam villa nestled in lush green mountains at sunset",
  },
  {
    id: "wellness-living", indexLabel: "02", categoryTag: "WELLNESS",
    uspMetric: "REST & BALANCE", elevationLabel: "MEANINGFUL LIVING", title: "Wellness Living",
    description: "Places that make room for rest, balance and meaningful living.",
    segments: [
      { text: "Places that make room for ", kind: "plain" }, { text: "rest, balance", kind: "metric" },
      { text: " and ", kind: "plain" }, { text: "meaningful living", kind: "serif" }, { text: ".", kind: "plain" },
    ],
    imageSrc: "/philosophy/wellness-living.svg",
    imageAlt: "Morning yoga and meditation overlooking misty hills",
  },
  {
    id: "distinctive-by-design", indexLabel: "03", categoryTag: "THOUGHTFUL SCALE",
    uspMetric: "OWN IDENTITY", elevationLabel: "PURPOSE & SETTING", title: "Distinctive by Design",
    description: "Each offering has its own identity, shaped by its purpose, setting and intended experience.",
    segments: [
      { text: "Each offering has ", kind: "plain" }, { text: "its own identity", kind: "serif" },
      { text: ", shaped by its purpose, setting and ", kind: "plain" }, { text: "intended experience", kind: "metric" }, { text: ".", kind: "plain" },
    ],
    imageSrc: "/philosophy/distinctive-by-design.svg",
    imageAlt: "Untouched mountain valley and serene natural landscape",
  },
];
