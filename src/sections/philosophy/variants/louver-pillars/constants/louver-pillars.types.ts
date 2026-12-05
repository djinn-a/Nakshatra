// Single responsibility: Type definitions for the 4 Philosophy 3D Louver pillars.

export interface LouverPillarItem {
  readonly id: string;
  readonly title: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly imageAnchor: "top" | "bottom";
  readonly imageLeftPx: number;
  readonly labelTopPx: number;
  readonly hasRightBorder: boolean;
}

