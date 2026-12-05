// Auto-generated per-category lazy variant loaders via `npm run sync:sources`.
import type { AnySectionComp, VariantLoader } from "../section-variant-loaders";
export const LOADERS: Record<string, VariantLoader> = { "harmony-deck": () => import("./variants/harmony-deck").then((m) => ({ default: m.HarmonyDeckLifestyle as AnySectionComp })), "panoramic-curtain": () => import("./variants/panoramic-curtain").then((m) => ({ default: m.PanoramicCurtainLifestyle as AnySectionComp })), "sticky-editorial": () => import("./variants/sticky-editorial").then((m) => ({ default: m.StickyEditorialLifestyle as AnySectionComp })) };
export const DEFAULT_KEY = "harmony-deck";
