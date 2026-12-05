// Single responsibility: Curated Wellness & Leisure tab group (5 cards) for Tabbed Accordion.

import type { TabbedAmenityGroup } from "../types";

export const WELLNESS_GROUP: TabbedAmenityGroup = {
  id: "wellness-leisure",
  label: "Wellness & Leisure",
  items: [
    { id: "infinity-pool", title: "Horizon Infinity Pool", shortLabel: "Infinity Pool", description: "Temperature-controlled lap deck overlooking terraced palms, paired with sunken cabanas and quiet morning swim lanes.", imageSrc: "/assets/images/tropical-infinity-pool.webp", imageAlt: "Sunlit infinity pool framed by tropical palms and stone decking", ctaLabel: "Explore space", ctaHref: "#amenities-infinity-pool" },
    { id: "stone-sanctuary", title: "Stone Meditation Pavilion", shortLabel: "Meditation", description: "Open-air travertine sanctuary surrounded by reflection ponds for unhurried dawn breathwork and evening stillness.", imageSrc: "/assets/images/stone-poolside-sanctuary.webp", imageAlt: "Tranquil stone meditation pavilion beside calm reflection water", ctaLabel: "Explore space", ctaHref: "#amenities-stone-sanctuary" },
    { id: "sunset-lounge", title: "Terrace Sunset Lounge", shortLabel: "Sunset Lounge", description: "Elevated timber deck with recessed fire pits and acoustic pergola seating curated for golden-hour gatherings.", imageSrc: "/assets/images/terrace-lounge-sunset.webp", imageAlt: "Warm sunset lounge terrace with architectural seating", ctaLabel: "Explore space", ctaHref: "#amenities-sunset-lounge" },
    { id: "glass-pavilion", title: "Cliffside Glass Club", shortLabel: "Glass Club", description: "Floor-to-ceiling low-iron glazing housing a private reading library, espresso bar, and panoramic valley viewing gallery.", imageSrc: "/assets/images/cliffside-glass-pavilion.webp", imageAlt: "Contemporary glass clubhouse overlooking highland greenery", ctaLabel: "Explore space", ctaHref: "#amenities-glass-pavilion" },
    { id: "evergreen-spa", title: "Evergreen Thermal Retreat", shortLabel: "Thermal Spa", description: "Cedar sauna suites, herbal steam rooms, and private botanical hydrotherapy courts nestled beneath mature shade canopy.", imageSrc: "/assets/images/evergreen-glass-retreat.webp", imageAlt: "Secluded glass wellness retreat surrounded by evergreen trees", ctaLabel: "Explore space", ctaHref: "#amenities-evergreen-spa" },
  ],
};
