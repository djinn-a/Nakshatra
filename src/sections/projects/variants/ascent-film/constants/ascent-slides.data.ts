// Single responsibility: Brand-neutral chapter data & verified public media for projects:ascent-film.

export interface AscentFeature { readonly id: string; readonly title: string; readonly description: string; }
export interface AscentSplitSlide {
  readonly id: string; readonly tag: string; readonly wordmark: string; readonly subtitle: string;
  readonly title: string; readonly description: string; readonly imageSrc: string; readonly imageAlt: string;
  readonly overlayTag: string; readonly overlayTitle: string; readonly quote: string;
  readonly features: readonly AscentFeature[];
}

export const ASCENT_POSTER = {
  eyebrow: "THREE WAYS TO EXPERIENCE THE LANDSCAPE",
  lines: [{ level: "01", text: "Begin with land." }, { level: "02", text: "Live among the forest." }, { level: "03", text: "Stay close to nature." }],
} as const;

export const ASCENT_GROUND_SLIDE: AscentSplitSlide = {
  id: "ground", tag: "01 · GROUND", wordmark: "THE ENCLAVE", subtitle: "PLOTTED SANCTUARY",
  title: "Plotted Enclave", quote: "Begin with land.", overlayTag: "54 FREEHOLD PLOTS", overlayTitle: "Foothills Meadow Reserve",
  description: "A thoughtfully planned gated enclave of 54 freehold plots shaped around mature tree lines and open meadows.",
  imageSrc: "/assets/images/aerial-green-meadow-plots.webp", imageAlt: "Aerial view of planned green meadow plots",
  features: [
    { id: "g1", title: "Natural Contours", description: "Master-planned around existing topography and sunlit clearings." },
    { id: "g2", title: "Room to Create", description: "Generous proportions built to frame your own architectural retreat." },
    { id: "g3", title: "Planned Infrastructure", description: "Underground utilities, stone-paved avenues, and 24/7 gated calm." },
    { id: "g4", title: "Effortless Access", description: "Minutes from valley trails yet seamlessly connected to the highway." },
  ],
};

export const ASCENT_DWELLING_SLIDE: AscentSplitSlide = {
  id: "dwelling", tag: "02 · DWELLING", wordmark: "THE PAVILIONS", subtitle: "FOREST VILLAS",
  title: "Forest Villas", quote: "Or, a home among the trees.", overlayTag: "17 BOUTIQUE VILLAS", overlayTitle: "Woodland Canopy Ridge",
  description: "Seventeen private timber-and-stone villas designed for deep stillness, framed by evergreen forest views.",
  imageSrc: "/assets/images/timber-forest-villa.webp", imageAlt: "Timber forest villa surrounded by misty pines",
  features: [
    { id: "d1", title: "Limited Collection", description: "Just 17 bespoke villas curated inside a low-density sanctuary." },
    { id: "d2", title: "Forest Immersion", description: "Floor-to-ceiling glazing opening directly onto woodland shade." },
    { id: "d3", title: "Managed Care", description: "Turnkey estate stewardship and year-round hospitality maintenance." },
    { id: "d4", title: "Private Courtyards", description: "Sheltered plunge pools and stargazing decks crafted for slow living." },
  ],
};

export const ASCENT_HORIZON = {
  eyebrow: "03 · HORIZON · COMING SOON", wordmark: "VALLEY RETREAT", subtitle: "HOSPITALITY SANCTUARY",
  title: "Coming Soon to the High Valley", sub: "A slower pace. A closer connection to nature — an intimate hospitality destination shaped around the surrounding ridge.",
  claim: "Private Preview · Limited Founder Invitations", ctaLabel: "Register your interest", ctaHref: "#contact",
  bgSrc: "/assets/images/golden-coastal-horizon.webp", bgAlt: "Golden horizon ridge view at sunset",
} as const;
