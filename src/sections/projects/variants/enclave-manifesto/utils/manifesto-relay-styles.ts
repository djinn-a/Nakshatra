// Single responsibility: Compute CSS custom property relay style objects for manifesto cards.

import type { CSSProperties } from "react";

export type RelayStyle = CSSProperties & {
  "--relay-start": string;
  "--relay-end": string;
  "--relay-desktop-start": string;
  "--relay-desktop-end": string;
  "--relay-mobile-start": string;
  "--relay-mobile-end": string;
};

// Uniformly scaled from the 1700svh base timeline to 1080svh scroll travel (1180svh track)
// so all 6 cards keep their exact 9.2/38 sync ratio while ending right after Card 06 settles.
const TRACK_SCALE = 1700 / 1080;

export function getRelayStyle(index: number, _total?: number): RelayStyle {
  const isFirst = index === 0;
  const start = isFirst ? 0 : 9.2 * (index - 1);
  const end = start + 38;
  const scaledStart = `${start * TRACK_SCALE}%`;
  const scaledEnd = `${end * TRACK_SCALE}%`;
  return {
    "--relay-start": scaledStart,
    "--relay-end": scaledEnd,
    "--relay-desktop-start": scaledStart,
    "--relay-desktop-end": scaledEnd,
    "--relay-mobile-start": scaledStart,
    "--relay-mobile-end": scaledEnd,
  } as RelayStyle;
}
