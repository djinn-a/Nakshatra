import { z } from "zod";

export const lifestyleCardSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string(),
  imageSrc: z.string().min(1),
  imageAlt: z.string(),
});

export const projectsConfigSchema = z.object({
  sectionLabel: z.string(),
  headingPrefix: z.string().min(1),
  headingAccent: z.string().min(1),
  description: z.string(),
  cards: z.array(lifestyleCardSchema).min(1),
});

export type LifestyleCardItem = z.infer<typeof lifestyleCardSchema>;
export type ProjectsConfig = z.infer<typeof projectsConfigSchema>;

export const PROJECTS_DEFAULT_CONFIG: ProjectsConfig = {
  sectionLabel: "The Lifestyle",
  headingPrefix: "Experience a Life",
  headingAccent: "Closer to Nature",
  description:
    "Enjoy the comfort of private pools, rooftop gardens, spacious interiors, and a secure gated community all designed to make your stay peaceful and relaxing.",
  cards: [
    { id: "furnished-villa", title: "Fully Furnished Villa", subtitle: "Begin with the ease of moving into a thoughtfully furnished forest retreat.", imageSrc: "/assets/images/timber-forest-villa.webp", imageAlt: "Warm timber forest cabin villa surrounded by pine trees" },
    { id: "private-pool", title: "Private Swimming Pool", subtitle: "Step into your own tranquil waters surrounded by lush botanical calm.", imageSrc: "/assets/images/tropical-infinity-pool.webp", imageAlt: "Tranquil infinity pool framed by tropical forest greenery" },
    { id: "rooftop-garden", title: "Rooftop Garden Terrace", subtitle: "Elevated open-air lounges crafted for stargazing, bonfires, and slow evenings.", imageSrc: "/assets/images/misty-mountain-lake.webp", imageAlt: "Misty mountain lake and valley panorama at golden hour" },
    { id: "gated-community", title: "Secure Gated Community", subtitle: "Complete peace of mind in a private, 24/7 guarded forest enclave.", imageSrc: "/assets/images/woodland-canopy-path.webp", imageAlt: "Sunlit forest canopy pathway inside a private woodland sanctuary" },
    { id: "spacious-living", title: "Spacious Living & Hospitality", subtitle: "Effortless ownership with expansive nature-facing lounges and 5-star care.", imageSrc: "/assets/images/evergreen-glass-retreat.webp", imageAlt: "Glass-walled nature retreat nestled in misty evergreens" },
  ],
};
