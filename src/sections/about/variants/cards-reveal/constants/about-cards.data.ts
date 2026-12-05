// Single responsibility: Curated architectural card media for about:cards-reveal using verified public assets.

export interface AboutCardItem {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
}

export const ABOUT_CARDS_DATA: readonly AboutCardItem[] = [
  { id: "c1", src: "/assets/images/foothills-residential-villa.webp", alt: "Foothills architectural villa framed by trees" },
  { id: "c2", src: "/assets/images/minimalist-courtyard-home.webp", alt: "Minimalist sunlit courtyard residence" },
  { id: "c3", src: "/assets/images/cedar-ridge-overlook.webp", alt: "Elevated cedar ridge mountain overlook" },
  { id: "c4", src: "/assets/images/cliffside-glass-pavilion.webp", alt: "Cliffside glass pavilion above the valley" },
  { id: "c5", src: "/assets/images/sunlit-forest-estate.webp", alt: "Sunlit forest estate nestled in pines" },
  { id: "c6", src: "/assets/images/terrace-lounge-sunset.webp", alt: "Open-air terrace lounge at sunset" },
  { id: "c7", src: "/assets/images/mountain-garden-residence.webp", alt: "Mountain garden residence at dusk" },
  { id: "c8", src: "/assets/images/stone-poolside-sanctuary.webp", alt: "Tranquil stone poolside architectural sanctuary" },
];
