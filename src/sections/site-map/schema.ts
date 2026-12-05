import { z } from "zod";

export const siteMapIconIdSchema = z.enum(["plots", "entrance", "shops", "temple", "landscaped", "park"]);
export const siteMapSlotIdSchema = z.enum(["leftTop", "leftMid", "leftBottom", "rightTop", "rightMid", "rightBottom"]);

export const siteMapPillSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  icon: siteMapIconIdSchema,
  side: z.enum(["left", "right"]),
  slot: siteMapSlotIdSchema,
});

export const siteMapConfigSchema = z.object({
  title: z.string().min(1),
  subtitle: z.string(),
  mapImageSrc: z.string().min(1),
  mapImageAlt: z.string(),
  pills: z.array(siteMapPillSchema).min(2).max(6),
});

export type SiteMapIconId = z.infer<typeof siteMapIconIdSchema>;
export type SiteMapSlotId = z.infer<typeof siteMapSlotIdSchema>;
export type SiteMapPillItem = z.infer<typeof siteMapPillSchema>;
export type SiteMapConfig = z.infer<typeof siteMapConfigSchema>;

export const SITE_MAP_DEFAULT_CONFIG: SiteMapConfig = {
  title: "Thoughtfully Planned, Beautifully Designed",
  subtitle: "Discover layouts that balance form and function, crafted for modern living and timeless comfort.",
  mapImageSrc: "/assets/placeholders/site-map.svg",
  mapImageAlt: "Master site map showing 54 planned plots, wide roads, gated entrance, retail shops, central green park, and dedicated temple",
  pills: [
    { id: "sm-plots", label: "54 Planned Plots", icon: "plots", side: "left", slot: "leftTop" },
    { id: "sm-entrance", label: "Gated Entrance", icon: "entrance", side: "left", slot: "leftMid" },
    { id: "sm-shops", label: "Retail Shops", icon: "shops", side: "left", slot: "leftBottom" },
    { id: "sm-temple", label: "Dedicated Temple", icon: "temple", side: "right", slot: "rightTop" },
    { id: "sm-landscaped", label: "Landscaped Spaces", icon: "landscaped", side: "right", slot: "rightMid" },
    { id: "sm-park", label: "Central Green Park", icon: "park", side: "right", slot: "rightBottom" },
  ],
};
