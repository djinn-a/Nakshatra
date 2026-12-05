// Single responsibility: Brand-neutral architectural copy & fallback aperture media for projects:prelude-aperture.

export interface PreludePillar {
  readonly numeral: string;
  readonly label: string;
  readonly desc: string;
}

export const PRELUDE_FALLBACK_MEDIA = {
  src: "/assets/images/stone-poolside-sanctuary.webp",
  alt: "Tranquil stone poolside architectural sanctuary",
} as const;

export const PRELUDE_COPY = {
  headingLines: ["Places Shaped", "by Quiet Craft"] as const,
  description:
    "Three distinct ways to inhabit the landscape — from private forest villas and plotted sanctuaries to intimate valley hospitality.",
  word: "One Philosophy",
  gloss: "VILLAS  ·  PLOTS  ·  HOSPITALITY",
  leftLabel: "WHAT WE BELIEVE",
  splitLine: "One philosophy. Three ways to experience it.",
  belief: "The finest places begin with respect for their setting, guiding every detail of architecture and living.",
  rightLabel: "CURATED PORTFOLIO",
  rightBody: "Crafted for enduring serenity, thoughtful spatial rhythm, and seamless indoor-outdoor living.",
  pillars: [
    { numeral: "I", label: "01. Forest Villas", desc: "A limited collection of architectural sanctuaries framed by mature woodland." },
    { numeral: "II", label: "02. Plotted Enclave", desc: "Thoughtfully planned freehold plots designed around natural contours." },
    { numeral: "III", label: "03. Valley Retreat", desc: "An intimate hospitality destination shaped around slow seasonal living." },
  ] satisfies readonly PreludePillar[],
} as const;
