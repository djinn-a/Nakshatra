// Auto-generated per-category lazy variant loaders via `npm run sync:sources`.
import type { AnySectionComp, VariantLoader } from "../section-variant-loaders";
export const LOADERS: Record<string, VariantLoader> = { "collection-cards": () => import("./variants/collection-cards").then((m) => ({ default: m.CollectionCardsGallery as AnySectionComp })), "editorial-spotlight": () => import("./variants/editorial-spotlight").then((m) => ({ default: m.EditorialSpotlightGallery as AnySectionComp })) };
export const DEFAULT_KEY = "collection-cards";
