import { z } from "zod";

export const heroConfigSchema = z.object({
  heroTitle: z.string().min(1),
  visionHeading: z.string().min(1),
  visionBody: z.string(),
  imageUrl: z.string().min(1),
  srSummary: z.string(),
});

export type HeroConfig = z.infer<typeof heroConfigSchema>;

export const HERO_DEFAULT_CONFIG: HeroConfig = {
  heroTitle: "OUR PROJECTS",
  visionHeading: "Where Every Vision Finds Its Place",
  visionBody:
    "Thoughtfully envisioned spaces where nature, architecture, and meaningful living come together.",
  imageUrl: "/assets/images/alpine-ridge-sunrise.webp",
  srSummary:
    "Our Projects — Where Every Vision Finds Its Place. Thoughtfully envisioned spaces where nature, architecture, and meaningful living come together.",
};
