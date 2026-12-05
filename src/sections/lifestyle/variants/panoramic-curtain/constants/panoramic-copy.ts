// Single responsibility: Merges LifestyleConfig with signature Panoramic Curtain defaults safely.

import { LIFESTYLE_DEFAULT_CONFIG, type LifestyleConfig } from "../../../schema";
import { PANORAMIC_DEFAULT_CARDS, PANORAMIC_HEADER } from "./panoramic.data";
import type { PanoramicCardItem } from "./panoramic.types";

export interface ResolvedPanoramicCopy {
  readonly headingLine1: string;
  readonly headingLine2: string;
  readonly subheading: string;
  readonly cards: readonly PanoramicCardItem[];
}

export function resolvePanoramicCopy(config?: Partial<LifestyleConfig>): ResolvedPanoramicCopy {
  const c = { ...LIFESTYLE_DEFAULT_CONFIG, ...config };
  const isDefaultItems =
    c.items.length === LIFESTYLE_DEFAULT_CONFIG.items.length &&
    c.items.every((it, idx) => it.title === LIFESTYLE_DEFAULT_CONFIG.items[idx]?.title);

  const cards: readonly PanoramicCardItem[] = isDefaultItems
    ? PANORAMIC_DEFAULT_CARDS
    : PANORAMIC_DEFAULT_CARDS.map((base, idx) => {
        const custom = c.items[idx];
        return custom ? { ...base, id: custom.id || base.id, title: custom.title, description: custom.description } : base;
      });

  return {
    headingLine1: c.titleLine1 === LIFESTYLE_DEFAULT_CONFIG.titleLine1 ? PANORAMIC_HEADER.headingLine1 : c.titleLine1,
    headingLine2: c.titleLine2 === LIFESTYLE_DEFAULT_CONFIG.titleLine2 ? PANORAMIC_HEADER.headingLine2 : c.titleLine2,
    subheading: c.description === LIFESTYLE_DEFAULT_CONFIG.description ? PANORAMIC_HEADER.subheading : c.description,
    cards,
  };
}
