import { z } from "zod";

export const philosophyConfigSchema = z.object({
  badgeLabel: z.string().min(1),
  heading: z.string().min(1),
  eyebrowPrimary: z.string().min(1),
  eyebrowSecondary: z.string().min(1),
  urbanMetric: z.string().min(1),
  sanctuaryMetric: z.string().min(1),
  bridgeLabel: z.string().min(1),
  description: z.string().optional(),
});

export type PhilosophyConfig = z.infer<typeof philosophyConfigSchema>;

export const PHILOSOPHY_DEFAULT_CONFIG: PhilosophyConfig = {
  badgeLabel: "OUR PHILOSOPHY",
  heading: "Where Life Finds Its Balance",
  eyebrowPrimary: "THE SANCTUARY SHIFT",
  eyebrowSecondary: "URBAN TO FOOTHILLS",
  urbanMetric: "AQI 480",
  sanctuaryMetric: "AQI 37",
  bridgeLabel: "LIVED SANCTUARY",
};
