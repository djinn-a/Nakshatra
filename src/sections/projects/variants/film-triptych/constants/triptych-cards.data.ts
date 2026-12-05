// Single responsibility: Curated 3-chapter Build · Live · Stay data with local WebP landscape imagery.

import type { TriptychCardSpec } from "./triptych.types";

export const TRIPTYCH_HEADER_DEFAULTS = { badgeLabel: "PROJECTS", headingPrefix: "Places Shaped by", headingAccent: "Advaitam", description: "Forest villas near Jim Corbett, a planned community on the Kashipur–Ramnagar Highway, and an upcoming riverside sanctuary in Marchula Valley." } as const;

export const TRIPTYCH_CHAPTERS: readonly [TriptychCardSpec, TriptychCardSpec, TriptychCardSpec] = [
  {
    id: "live", verb: "Live", eyebrow: "BOUTIQUE FOREST VILLAS · JIM CORBETT", wordmarkTitle: "Advaitam 17", wordmarkSub: "FOREST VILLAS",
    description: "17 exclusive G+2, 4 BHK boutique forest villas across 1 gated acre in Jim Corbett. Fully furnished 2,070 sq.ft. residences with private swimming pools and rooftop fire decks — starting at ₹ 1.75 Cr.",
    ctaLabel: "Explore Advaitam 17", ctaHref: "#advaitam-17",
    imageSrc: "/assets/images/timber-forest-villa.webp",
    imageAlt: "Timber forest villa surrounded by warm evening deck lighting and evergreens",
    stats: [
      { id: "l1", iconId: "rupee", topText: "Starting at", mainText: "₹ 1.75 Cr" },
      { id: "l2", iconId: "villa", topText: "4 BHK · 2,070 Sq.Ft.", mainText: "G+2 Forest Villas" },
      { id: "l3", iconId: "pool", topText: "Private Pool & Deck", mainText: "Heated Plunge Pool" },
      { id: "l4", iconId: "turnkey", topText: "Fully Furnished", mainText: "Managed Rental Yield" },
    ],
  },
  {
    id: "build", verb: "Build", eyebrow: "PREMIUM PLOTTED DEVELOPMENT", wordmarkTitle: "Advaitam Enclave", wordmarkSub: "LIVE · GROW · BELONG",
    description: "54 masterplanned freehold plots (100–186 sq.yds.) across 2.5 gated acres on the Jim Corbett National Highway, Kashipur — starting at ₹ 19 Lakhs, minutes from IIM Kashipur and SIDCUL.",
    ctaLabel: "Explore Advaitam Enclave", ctaHref: "#corbett-enclave",
    imageSrc: "/assets/images/misty-mountain-lake.webp",
    imageAlt: "Sunlit mountain foothills and open meadow estate along the Corbett corridor",
    stats: [
      { id: "b1", iconId: "rupee", topText: "Starting at", mainText: "₹ 19 Lakhs" },
      { id: "b2", iconId: "plot", topText: "100–186 Sq.Yds.", mainText: "Freehold Plots" },
      { id: "b3", iconId: "growth", topText: "2.5 Acres", mainText: "Gated Development" },
      { id: "b4", iconId: "road", topText: "Prime Growth Corridor", mainText: "Jim Corbett Highway" },
    ],
  },
  {
    id: "stay", verb: "Stay", eyebrow: "RIVERSIDE SANCTUARY · MARCHULA VALLEY", isCentered: true,
    wordmarkTitle: "Advaitam Resort", wordmarkSub: "COMING SOON", taglineWords: ["PAUSE", "BREATHE", "BELONG"],
    description: "An intimate riverside mountain retreat along the misty Marchula valley in Jim Corbett — crafted around unhurried stillness, wellness, and private invitation-only previews.",
    ctaLabel: "Request a Private Preview", ctaHref: "#contact-resorts",
    imageSrc: "/assets/images/tropical-infinity-pool.webp",
    imageAlt: "Mirror-still infinity pool overlooking a misty riverside mountain valley at sunrise",
    stats: [
      { id: "s1", iconId: "pin", topText: "Marchula Valley", mainText: "Jim Corbett", mainAccent: "Riverside" },
      { id: "s2", iconId: "river", topText: "Infinity Pool & Spa", mainText: "Mountain Sanctuary" },
      { id: "s3", iconId: "growth", topText: "Opening Soon", mainText: "By Private Invitation" },
      { id: "s4", iconId: "turnkey", topText: "Owner Privileges", mainText: "Curated Hospitality" },
    ],
  },
];
