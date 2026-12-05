import { z } from "zod";

export const amenityIconIdSchema = z.enum(["gate", "shield", "park", "play", "light", "temple"]);

export const amenityCardSchema = z.object({
  id: z.string().min(1),
  number: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  iconId: amenityIconIdSchema,
  imageSrc: z.string().min(1),
  imageAlt: z.string(),
  objectPosition: z.string().optional(),
});

export const amenitiesConfigSchema = z.object({
  sectionLabel: z.string().min(1),
  items: z.array(amenityCardSchema).min(1).max(6),
});

export type AmenityIconId = z.infer<typeof amenityIconIdSchema>;
export type AmenityCardItem = z.infer<typeof amenityCardSchema>;
export type AmenitiesConfig = z.infer<typeof amenitiesConfigSchema>;

export const AMENITIES_DEFAULT_CONFIG: AmenitiesConfig = {
  sectionLabel: "Signature Estate Amenities",
  items: [
    { id: "grand-entrance", number: "01", title: "Grand Entrance", iconId: "gate", description: "Make a lasting first impression with an architectural gateway and arrival court thoughtfully crafted to welcome you home.", imageSrc: "/assets/images/sunlit-forest-estate.webp", imageAlt: "Sunlit estate gateway framed by manicured timber avenues" },
    { id: "gated-community", number: "02", title: "Gated Community", iconId: "shield", description: "Experience complete peace of mind inside a private walled sanctuary with 24/7 guarded entry and wide tree-lined avenues.", imageSrc: "/assets/images/woodland-canopy-path.webp", imageAlt: "Private guarded woodland avenue inside the gated community" },
    { id: "landscape-park", number: "03", title: "Landscape Park", iconId: "park", description: "Breathe open valley air along palm-lined boulevards and manicured green courts designed for unhurried morning walks.", imageSrc: "/assets/images/aerial-green-meadow-plots.webp", imageAlt: "Expansive landscaped green meadows and estate boulevards" },
    { id: "children-play-area", number: "04", title: "Children Play Area", iconId: "play", description: "Safe, sunlit play lawns and shaded garden pavilions where younger generations can gather, explore, and grow outdoors.", imageSrc: "/assets/images/mountain-garden-residence.webp", imageAlt: "Sunlit mountain garden lawns and family pavilions", objectPosition: "center 72%" },
    { id: "modern-lighting", number: "05", title: "Modern Lighting", iconId: "light", description: "Warm architectural streetlamps and low-glare bollard illumination guide every evening stroll beneath clear highland skies.", imageSrc: "/assets/images/pine-valley-dusk-cabin.webp", imageAlt: "Warm dusk architectural lighting along pine valley pathways" },
    { id: "sacred-pavilion", number: "06", title: "Sacred Pavilion", iconId: "temple", description: "Begin every morning in quiet contemplation at the dedicated stone sanctuary nestled amidst tranquil estate gardens.", imageSrc: "/assets/images/stone-poolside-sanctuary.webp", imageAlt: "Tranquil stone meditation pavilion surrounded by estate greenery", objectPosition: "50% 25%" },
  ],
};
