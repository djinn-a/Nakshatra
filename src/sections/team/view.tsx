import type { ComponentType } from "react";
import type { SectionRendererProps } from "@/types";
import type { TeamConfig } from "./schema";
import { SpecialistAdvisorySplitTeam } from "./variants/specialist-advisory-split";
import { TeamCarousel } from "./variants/team-carousel";

const TEAM_VARIANTS: Record<string, ComponentType<SectionRendererProps<TeamConfig>>> = {
  "team-carousel": TeamCarousel,
  "specialist-advisory-split": SpecialistAdvisorySplitTeam,
};

export function TeamView(props: SectionRendererProps<TeamConfig>) {
  const Variant = TEAM_VARIANTS[props.variantId] ?? TeamCarousel;
  return <Variant {...props} />;
}
