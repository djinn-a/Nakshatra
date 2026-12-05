// Single responsibility: Exact Figma SVG polygon paths for the 3 collage tiles & shaped trust card backdrop.
export interface CollageTileSpec {
  readonly key: "tile1" | "tile2" | "tile3";
  readonly viewBox: string;
  readonly width: number;
  readonly height: number;
  readonly path: string;
  readonly alt: string;
}

export const COLLAGE_TILE_SPECS: readonly CollageTileSpec[] = [
  {
    key: "tile1",
    viewBox: "0 0 260 384",
    width: 260,
    height: 384,
    path: "M0 41.60V327.73C0 355.7 27.05 375.7 53.79 367.50L230.59 313.30C248.06 307.94 260 291.8 260 273.53V41.60C260 18.62 241.37 0 218.39 0H41.60C18.62 0 0 18.62 0 41.60Z",
    alt: "Agricultural film application",
  },
  {
    key: "tile2",
    viewBox: "0 0 260 215",
    width: 260,
    height: 215,
    path: "M0 161.45V41.60C0 18.62 18.62 0 41.6 0H218.39C241.37 0 260 18.62 260 41.60V116.33C260 135.35 247.1 151.94 228.68 156.65L51.88 201.76C25.58 208.47 0 188.59 0 161.45Z",
    alt: "Packaging and wrapping application",
  },
  {
    key: "tile3",
    viewBox: "0 0 260 384",
    width: 260,
    height: 384,
    path: "M260 342.39V56.26C260 28.29 232.94 8.29 206.2 16.49L29.4 70.69C11.93 76.05 0 92.19 0 110.47V342.39C0 365.37 18.62 384 41.6 384H218.39C241.37 384 260 365.37 260 342.39Z",
    alt: "Industrial storage application",
  },
] as const;

export const TRUST_CARD_BG_PATH =
  "M260 53.55V173.39C260 196.37 241.37 215 218.39 215H41.60C18.62 215 0 196.37 0 173.39V98.66C0 79.64 12.89 63.05 31.31 58.35L208.11 13.23C234.41 6.52 260 26.4 260 53.55Z";
