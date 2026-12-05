// Single responsibility: Type definitions for the lifestyle:harmony-deck 3D stacked card variant.

export type CopySide = "right" | "left";

export interface HarmonyCardItem {
  readonly id: string;
  readonly chapter: string;
  readonly title: string;
  readonly copy: string;
  readonly image: string;
  readonly alt: string;
  readonly side: CopySide;
}
