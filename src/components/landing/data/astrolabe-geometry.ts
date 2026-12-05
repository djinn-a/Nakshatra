import type { LayoutRecipeId } from "./studio-composition-types";

export const ASTROLABE_CX = 400;
export const ASTROLABE_CY = 330;
export const ASTROLABE_R = 268;

export interface NakshatraTick {
  id: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  isMajor: boolean;
}

export const NAKSHATRA_TICKS: readonly NakshatraTick[] = Array.from({ length: 27 }, (_, i) => {
  const angle = (i / 27) * Math.PI * 2 - Math.PI / 2;
  const isMajor = i % 3 === 0;
  const inner = ASTROLABE_R - (isMajor ? 14 : 7);
  const outer = ASTROLABE_R + (isMajor ? 8 : 3);
  return {
    id: i,
    x1: +(ASTROLABE_CX + Math.cos(angle) * inner).toFixed(2),
    y1: +(ASTROLABE_CY + Math.sin(angle) * inner).toFixed(2),
    x2: +(ASTROLABE_CX + Math.cos(angle) * outer).toFixed(2),
    y2: +(ASTROLABE_CY + Math.sin(angle) * outer).toFixed(2),
    isMajor,
  };
});

export const YOGATARA_DEG: Record<LayoutRecipeId, number> = {
  hero: -22,
  bento: 0,
  mobile: 22,
};

export const PLANE_RAY_TARGETS = [
  { id: "tl", x: 185, y: 245 },
  { id: "tr", x: 615, y: 245 },
  { id: "bl", x: 225, y: 455 },
  { id: "br", x: 575, y: 455 },
] as const;

export const PLUMB_X_POSITIONS = [96, 212, 328, 444] as const;

