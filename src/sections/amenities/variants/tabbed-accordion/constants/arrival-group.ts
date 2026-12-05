// Single responsibility: Curated Arrival & Grounds tab group (6 cards) for Tabbed Accordion.

import type { TabbedAmenityGroup } from "../types";

export const ARRIVAL_GROUP: TabbedAmenityGroup = {
  id: "arrival-grounds",
  label: "Arrival & Grounds",
  items: [
    { id: "grand-gateway", title: "Architectural Arrival Court", shortLabel: "Arrival Court", description: "Sculpted limestone entry portal with shaded drop-off bays, water cascades, and dedicated concierge reception.", imageSrc: "/assets/images/sunlit-forest-estate.webp", imageAlt: "Sunlit estate gateway framed by manicured timber avenues", ctaLabel: "Explore space", ctaHref: "#amenities-grand-gateway" },
    { id: "canopy-avenue", title: "Woodland Canopy Boulevard", shortLabel: "Canopy Walk", description: "Tree-lined internal promenade with permeable stone paving, shaded benches, and traffic-calmed pedestrian priority.", imageSrc: "/assets/images/woodland-canopy-path.webp", imageAlt: "Guarded woodland avenue lined with mature shade trees", ctaLabel: "Explore space", ctaHref: "#amenities-canopy-avenue" },
    { id: "meadow-commons", title: "Central Meadow Commons", shortLabel: "Meadow Park", description: "Expansive manicured lawns engineered for morning jogs, community picnics, and unobstructed open-sky sightlines.", imageSrc: "/assets/images/aerial-green-meadow-plots.webp", imageAlt: "Expansive landscaped green meadows and estate boulevards", ctaLabel: "Explore space", ctaHref: "#amenities-meadow-commons" },
    { id: "dusk-illumination", title: "Low-Glare Dusk Illumination", shortLabel: "Dusk Lighting", description: "Dark-sky compliant architectural bollards and warm uplighting that guide evening walks while preserving starlit skies.", imageSrc: "/assets/images/pine-valley-dusk-cabin.webp", imageAlt: "Warm dusk architectural lighting along pine valley pathways", ctaLabel: "Explore space", ctaHref: "#amenities-dusk-illumination" },
    { id: "scenic-drive", title: "Foothills Scenic Approach", shortLabel: "Scenic Drive", description: "Private double-lane landscaped approach road with concealed utilities, stone retaining walls, and 24/7 perimeter monitoring.", imageSrc: "/assets/images/scenic-foothills-highway.webp", imageAlt: "Curving landscaped foothills road approaching the estate", ctaLabel: "Explore space", ctaHref: "#amenities-scenic-drive" },
    { id: "campus-green", title: "Botanical Learning Courtyard", shortLabel: "Botanical Yard", description: "Curated native flora quadrants with labeled medicinal plantings, shaded amphitheater steps, and rainwater bioswales.", imageSrc: "/assets/images/green-institutional-campus.webp", imageAlt: "Green landscaped courtyard framed by low-rise architecture", ctaLabel: "Explore space", ctaHref: "#amenities-campus-green" },
  ],
};
