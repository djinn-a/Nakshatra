// Auto-generated per-category lazy variant loaders via `npm run sync:sources`.
import type { AnySectionComp, VariantLoader } from "../section-variant-loaders";
export const LOADERS: Record<string, VariantLoader> = { "specialist-advisory-split": () => import("./variants/specialist-advisory-split").then((m) => ({ default: m.SpecialistAdvisorySplitTeam as AnySectionComp })), "team-carousel": () => import("./variants/team-carousel").then((m) => ({ default: m.TeamCarousel as AnySectionComp })) };
export const DEFAULT_KEY = "specialist-advisory-split";
