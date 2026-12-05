// Auto-generated per-category lazy variant loaders via `npm run sync:sources`.
import type { AnySectionComp, VariantLoader } from "../section-variant-loaders";
export const LOADERS: Record<string, VariantLoader> = { "access-flowchart": () => import("./variants/access-flowchart").then((m) => ({ default: m.AccessFlowchartTechnicalSpecs as AnySectionComp })), "diagram-showcase": () => import("./variants/diagram-showcase").then((m) => ({ default: m.DiagramShowcaseTechnicalSpecs as AnySectionComp })), "stacked-layers": () => import("./variants/stacked-layers").then((m) => ({ default: m.StackedLayersTechnicalSpecs as AnySectionComp })) };
export const DEFAULT_KEY = "access-flowchart";
