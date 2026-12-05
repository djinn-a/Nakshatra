// Single responsibility: Backward-safe defaults resolver for Team Carousel.
import { TEAM_DEFAULT_CONFIG, type TeamConfig } from "../../../schema";

export function resolveTeamCarouselData(config: TeamConfig): TeamConfig {
  const merged = { ...TEAM_DEFAULT_CONFIG, ...config };
  const members = Array.isArray(merged.members) && merged.members.length > 0
    ? merged.members
    : TEAM_DEFAULT_CONFIG.members;

  return {
    eyebrow: merged.eyebrow || TEAM_DEFAULT_CONFIG.eyebrow,
    heading: merged.heading || TEAM_DEFAULT_CONFIG.heading,
    description: merged.description || TEAM_DEFAULT_CONFIG.description,
    members,
  };
}
