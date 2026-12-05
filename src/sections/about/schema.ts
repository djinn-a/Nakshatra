import { z } from "zod";

export const aboutConfigSchema = z.object({
  badgeLabel: z.string().min(1),
  heading: z.string().min(1),
  highlightPhrases: z.string(),
  supportingText: z.string().optional(),
  ctaText: z.string().optional(),
  ctaLink: z.string().optional(),
  bannerImage: z.string().optional(),
  portraitImage: z.string().optional(),
  expertiseTitle: z.string().optional(),
  expertiseDescription: z.string().optional(),
  expertiseBgImage: z.string().optional(),
  strengthStat: z.string().optional(),
  strengthSubtitle: z.string().optional(),
  strengthDescription: z.string().optional(),
});

export type AboutConfig = z.infer<typeof aboutConfigSchema>;

export const ABOUT_DEFAULT_CONFIG: AboutConfig = {
  badgeLabel: "ABOUT US",
  heading:
    "Good architecture does not merely occupy land — it listens to it, shaping quiet sanctuaries where you experience it every day.",
  highlightPhrases: "Good architecture, experience it every day",
};
