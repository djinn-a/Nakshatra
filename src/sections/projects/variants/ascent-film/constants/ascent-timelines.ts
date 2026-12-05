// Single responsibility: Scroll choreography ranges (% of --ns-pf-projects 880svh track) for projects:ascent-film.

export type AscentRange = readonly [number, number] | string;

export const ASCENT_TIMELINES = {
  len: "880svh",
  pill: { in: [8, 12] as AscentRange, out: [17, 20] as AscentRange },
  lines: [[9, 13] as AscentRange, [10.5, 14.5] as AscentRange, [12, 16] as AscentRange],
  linesOut: [17, 20] as AscentRange,
  groundReveal: [19, 26] as AscentRange,
  dezoomGround: [19, 44] as AscentRange,
  groundCopy: { in: [22, 26] as AscentRange, out: [30, 32] as AscentRange },
  logoGround: { in: [26, 30] as AscentRange, out: [32, 34] as AscentRange },
  dimGround: { in: [28, 32] as AscentRange, out: [35, 37] as AscentRange },
  shrinkGround: [36, 41] as AscentRange,
  contentGround: [40, 45] as readonly [number, number],
  dwellingRise: [48, 54] as AscentRange,
  dezoomDwelling: [48, 72] as AscentRange,
  dwellingCopy: { in: [53, 57] as AscentRange, out: [61, 64] as AscentRange },
  logoDwelling: { in: [55, 59] as AscentRange, out: [62, 65] as AscentRange },
  dimDwelling: { in: [57, 61] as AscentRange, out: [64, 66] as AscentRange },
  shrinkDwelling: [64, 70] as AscentRange,
  contentDwelling: [69, 75] as readonly [number, number],
  horizonRise: [79, 85] as AscentRange,
  posterOut: [85, 86] as AscentRange,
  lock: [83, 86] as AscentRange,
  lockup: [84, 88] as AscentRange,
  horizonTitle: [85, 88] as AscentRange,
  horizonCta: [87, 90] as AscentRange,
  horizonExit: [92, 100] as AscentRange,
  horizonRetire: [98, 100] as AscentRange,
} as const;
