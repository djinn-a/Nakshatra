// Auto-generated per-category lazy variant loaders via `npm run sync:sources`.
import type { AnySectionComp, VariantLoader } from "../section-variant-loaders";
export const LOADERS: Record<string, VariantLoader> = { "credentials-banner": () => import("./variants/credentials-banner").then((m) => ({ default: m.CredentialsBannerTrustedBy as AnySectionComp })), "infinite-marquee": () => import("./variants/infinite-marquee").then((m) => ({ default: m.InfiniteMarqueeTrustedBy as AnySectionComp })), "peek-video-testimonials": () => import("./variants/peek-video-testimonials").then((m) => ({ default: m.PeekVideoTestimonialsTrustedBy as AnySectionComp })) };
export const DEFAULT_KEY = "credentials-banner";
