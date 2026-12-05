// Single responsibility: Pure-CSS scroll timeline ranges and CSS animation-range formatter for Film Triptych.

import type { TriptychRange } from "./triptych.types";

export const TRIPTYCH_TIMELINE = {
  len: "720svh",
  header: { in: [-50, 2] as TriptychRange, out: [3, 8.5] as TriptychRange },
  panelsIn: [-40, 2] as TriptychRange,
  live: { content: { in: [19, 27] as TriptychRange, out: [37, 41] as TriptychRange }, dezoom: [10, 42] as TriptychRange },
  build: { content: { in: [50, 58] as TriptychRange, out: [68, 72] as TriptychRange }, dezoom: [40, 73] as TriptychRange },
  stay: { content: { in: [80, 88] as TriptychRange }, dezoom: [71, 99] as TriptychRange },
} as const;

function edge(n: number): string {
  if (n < 0) return `entry ${+(100 + n).toFixed(2)}%`;
  if (n > 100) return `exit ${+(n - 100).toFixed(2)}%`;
  return `contain ${+n.toFixed(2)}%`;
}

export function toScrollRange(r: TriptychRange): string {
  return `${edge(r[0])} ${edge(r[1])}`;
}
