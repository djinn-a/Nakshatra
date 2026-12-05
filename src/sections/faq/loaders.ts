// Auto-generated per-category lazy variant loaders via `npm run sync:sources`.
import type { AnySectionComp, VariantLoader } from "../section-variant-loaders";
export const LOADERS: Record<string, VariantLoader> = { "botanical-editorial": () => import("./variants/botanical-editorial").then((m) => ({ default: m.BotanicalEditorialFaq as AnySectionComp })), "split-card-accordion": () => import("./variants/split-card-accordion").then((m) => ({ default: m.SplitCardAccordionFaq as AnySectionComp })) };
export const DEFAULT_KEY = "botanical-editorial";
