// Single responsibility: Curated Pavilion & Living tab group (7 cards) testing dense accordion geometry.

import type { TabbedAmenityGroup } from "../types";

export const PAVILION_GROUP: TabbedAmenityGroup = {
  id: "pavilion-living",
  label: "Pavilion & Living",
  items: [
    { id: "courtyard-home", title: "Minimalist Courtyard Verandah", shortLabel: "Courtyard", description: "Indoor-outdoor living pavilions anchored by deep eaves, natural cross-ventilation, and private reflecting courts.", imageSrc: "/assets/images/minimalist-courtyard-home.webp", imageAlt: "Minimalist courtyard home with calm reflecting pool", ctaLabel: "Explore space", ctaHref: "#amenities-courtyard-home" },
    { id: "timber-villa", title: "Timber Forest Residence", shortLabel: "Timber Villa", description: "Sustainably sourced teak louvers and warm stone hearths crafted to age gracefully alongside surrounding pines.", imageSrc: "/assets/images/timber-forest-villa.webp", imageAlt: "Timber architectural villa nestled in pine forest", ctaLabel: "Explore space", ctaHref: "#amenities-timber-villa" },
    { id: "garden-lawns", title: "Family Garden Pavilions", shortLabel: "Garden Lawns", description: "Sunlit multi-generational play lawns paired with shaded tea decks and sightline-safe garden trails.", imageSrc: "/assets/images/mountain-garden-residence.webp", imageAlt: "Mountain garden lawns and shaded family pavilion", ctaLabel: "Explore space", ctaHref: "#amenities-garden-lawns" },
    { id: "ridge-overlook", title: "Cedar Ridge Overlook Deck", shortLabel: "Ridge Deck", description: "Cantilevered timber viewing platform suspended above the valley floor for crisp sunrise coffee and stargazing.", imageSrc: "/assets/images/cedar-ridge-overlook.webp", imageAlt: "Elevated cedar ridge overlook above forested hills", ctaLabel: "Explore space", ctaHref: "#amenities-ridge-overlook" },
    { id: "misty-lake", title: "Lakeside Boathouse Promenade", shortLabel: "Lake Deck", description: "Quiet wooden jetty and shoreline walking trail overlooking calm highland waters shrouded in morning mist.", imageSrc: "/assets/images/misty-mountain-lake.webp", imageAlt: "Misty mountain lake framed by evergreen shoreline", ctaLabel: "Explore space", ctaHref: "#amenities-misty-lake" },
    { id: "alpine-sunrise", title: "Alpine Sunrise Amphitheater", shortLabel: "Amphitheater", description: "Terraced natural stone seating oriented east for acoustic recitals, yoga circles, and seasonal estate gatherings.", imageSrc: "/assets/images/alpine-ridge-sunrise.webp", imageAlt: "Golden sunrise illuminating alpine ridge landscape", ctaLabel: "Explore space", ctaHref: "#amenities-alpine-sunrise" },
    { id: "coastal-horizon", title: "Golden Horizon Pavilion", shortLabel: "Horizon Hall", description: "Private dining and celebration hall framed by expansive glass sliders opening directly onto twilight terraces.", imageSrc: "/assets/images/golden-coastal-horizon.webp", imageAlt: "Golden twilight horizon over architectural terrace", ctaLabel: "Explore space", ctaHref: "#amenities-coastal-horizon" },
  ],
};
