// Single responsibility: Tactile detent curve and scroll-to-cylinder progress mapping with entry roll-in.

export const STOPS = [0, 0.2, 0.39, 0.58, 0.77, 0.94] as const;

function applyDetentEasing(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  if (clamped < 0.14) return (clamped / 0.14) * 0.04;
  if (clamped > 0.86) return 0.96 + ((clamped - 0.86) / 0.14) * 0.04;
  const mid = (clamped - 0.14) / 0.72;
  const smooth = mid * mid * (3 - 2 * mid);
  return 0.04 + smooth * 0.92;
}

export function mapContainToCylinderProgress(containProgress: number, entryOffsetProgress = 0): number {
  const c = Math.max(0, Math.min(1, containProgress));
  const preRollOffset = (1 - Math.max(0, Math.min(1, entryOffsetProgress))) * -0.42;
  if (c <= 0.12) return preRollOffset + (c / 0.12) * 0.04;
  if (c <= STOPS[1]) return 0.04 + ((c - 0.12) / (STOPS[1] - 0.12)) * 0.12;
  if (c <= STOPS[2]) return 0.16 + applyDetentEasing((c - STOPS[1]) / (STOPS[2] - STOPS[1])) * 0.84;
  if (c <= STOPS[3]) return 1 + applyDetentEasing((c - STOPS[2]) / (STOPS[3] - STOPS[2]));
  if (c <= STOPS[4]) return 2 + applyDetentEasing((c - STOPS[3]) / (STOPS[4] - STOPS[3]));
  if (c <= STOPS[5]) return 3 + applyDetentEasing((c - STOPS[4]) / (STOPS[5] - STOPS[4]));
  return 4;
}
