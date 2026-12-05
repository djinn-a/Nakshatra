// Auto-generated per-category lazy variant loaders via `npm run sync:sources`.
import type { AnySectionComp, VariantLoader } from "../section-variant-loaders";
export const LOADERS: Record<string, VariantLoader> = { "granule-grid": () => import("./variants/granule-grid").then((m) => ({ default: m.GranuleGridProducts as AnySectionComp })), "pipe-grid": () => import("./variants/pipe-grid").then((m) => ({ default: m.PipeGridProducts as AnySectionComp })), "product-range": () => import("./variants/product-range").then((m) => ({ default: m.ProductRangeSection as AnySectionComp })) };
export const DEFAULT_KEY = "granule-grid";
