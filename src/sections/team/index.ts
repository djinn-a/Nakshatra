import { defineSection } from "@/lib/registry";
import { TEAM_FIELDS } from "./fields";
import { TEAM_DEFAULT_CONFIG, teamConfigSchema } from "./schema";
import { resolveTeamSpec } from "./spec";

export const teamSection = defineSection({
  id: "team",
  name: "Team",
  category: "team",
  description: "Leadership and specialist showcases with horizontal scroll-snap carousels and expandable frosted-glass bio cards.",
  variants: [
    {
      id: "team-carousel",
      label: "Team Carousel",
      layoutSummary: "Split 60/40 header + 1/2/2.5/3.5 scroll-snap carousel with hover/tap expandable glass bio cards & dot/arrow controls",
    },
    {
      id: "specialist-advisory-split",
      label: "Specialist Advisory Split",
      layoutSummary: "2-col advisory CTA & reassurance check paired with accent-bordered header and responsive 84px->220px specialist profile cards",
    },
  ],
  fields: TEAM_FIELDS,
  configSchema: teamConfigSchema,
  defaultConfig: TEAM_DEFAULT_CONFIG,
  resolveSpec: resolveTeamSpec,
});
