import type { SectionSpec, SpecResolveContext } from "@/types";
import type { TeamConfig } from "./schema";
import { resolveTeamCarouselSpec } from "./variants/team-carousel/constants/team-carousel-spec";

export function resolveTeamSpec(ctx: SpecResolveContext<TeamConfig>): SectionSpec {
  return resolveTeamCarouselSpec(ctx);
}
