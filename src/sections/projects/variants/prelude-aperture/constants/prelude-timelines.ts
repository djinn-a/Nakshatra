// Single responsibility: Scroll choreography ranges (% of --ns-pf track) for projects:prelude-aperture.

export type PreludeRange = readonly [number, number] | string;

export const PRELUDE_TIMELINES = {
  len: "290svh",
  header: { in: [-55, 8] as PreludeRange, morph: [20, 38] as PreludeRange, out: [78, 85] as PreludeRange },
  datumLine: { in: [26, 40] as PreludeRange, out: [78, 84] as PreludeRange },
  stageMorph: [20, 40] as PreludeRange,
  ghostOut: [4, 10] as PreludeRange,
  dim: { in: [20, 36] as PreludeRange },
  word: { in: [28, 44] as PreludeRange, out: [78, 84] as PreludeRange },
  gloss: { in: [31, 46] as PreludeRange, out: [78, 84] as PreludeRange },
  index: [
    [36, 50] as PreludeRange,
    [40, 54] as PreludeRange,
    [44, 58] as PreludeRange,
  ],
  indexOut: [78, 85] as PreludeRange,
} as const;
