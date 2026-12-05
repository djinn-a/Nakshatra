// Single responsibility: Barrel export combining all 5 philosophy pillars.

import { PHILOSOPHY_TABS_A } from "./philosophy-tabs-a";
import { PHILOSOPHY_TABS_B } from "./philosophy-tabs-b";
import type { PhilosophyTabItem } from "./philosophy-types";

export type { PhilosophyHighlightSegment, PhilosophyTabItem } from "./philosophy-types";
export const PHILOSOPHY_TABS: readonly PhilosophyTabItem[] = [...PHILOSOPHY_TABS_A, ...PHILOSOPHY_TABS_B];
