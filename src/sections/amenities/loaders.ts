// Auto-generated per-category lazy variant loaders via `npm run sync:sources`.
import type { AnySectionComp, VariantLoader } from "../section-variant-loaders";
export const LOADERS: Record<string, VariantLoader> = { "spine-accordion": () => import("./variants/spine-accordion").then((m) => ({ default: m.SpineAccordionAmenities as AnySectionComp })), "tabbed-accordion": () => import("./variants/tabbed-accordion").then((m) => ({ default: m.TabbedAccordionAmenities as AnySectionComp })) };
export const DEFAULT_KEY = "spine-accordion";
