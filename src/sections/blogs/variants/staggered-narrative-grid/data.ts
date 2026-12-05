export interface NarrativeItem {
  id: string;
  title: string;
  excerpt: string;
  href: string;
  image: string;
  tall: boolean;
}

export const NARRATIVE_INTRO =
  "Fuel your ambition in an environment where innovation meets impact. At Vserve, we're building a future together.";

export const NARRATIVE_ITEMS: NarrativeItem[] = [
  { id: "n1", title: "Veiled Motion", excerpt: "A study in ethereal movement where form meets emotion in soft, dreamlike light.", href: "#insights-1", image: "/assets/images/golden-coastal-horizon.webp", tall: true },
  { id: "n2", title: "Quiet Horizon", excerpt: "Exploring timeless architectural proportion across tranquil coastal and alpine landscapes.", href: "#insights-2", image: "/assets/images/misty-mountain-lake.webp", tall: false },
  { id: "n3", title: "Enduring Form", excerpt: "How purposeful design and cross-sector craft create resilient long-term value.", href: "#insights-3", image: "/assets/images/cedar-ridge-overlook.webp", tall: true },
  { id: "n4", title: "Dawn Perspectives", excerpt: "Reflections on leadership, stewardship, and sustainable enterprise transformation.", href: "#insights-4", image: "/assets/images/river-valley-mist-dawn.webp", tall: false },
];
