// Single responsibility: Type definitions for lifestyle:panoramic-curtain scroll reveal rows.

import type { CSSProperties } from "react";

export type PanoramicIconKey = "home" | "sparkles" | "trees" | "landmark";

export interface PanoramicCardItem {
  readonly id: string;
  readonly index: 0 | 1 | 2 | 3;
  readonly title: string;
  readonly description: string;
  readonly iconKey: PanoramicIconKey;
  readonly scrollStart: number;
  readonly scrollEnd: number;
}

export type RowCustomVars = CSSProperties & {
  "--row-index": number;
  "--row-p": string;
};
