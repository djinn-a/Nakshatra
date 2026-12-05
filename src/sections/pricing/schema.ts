import { z } from "zod";

export const pricingSpecItemSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  value: z.string().min(1),
});

export const pricingConfigSchema = z.object({
  eyebrow: z.string().optional(),
  subtitle: z.string().min(1),
  price: z.string().min(1),
  priceNote: z.string().optional(),
  ctaLabel: z.string(),
  ctaHref: z.string().optional(),
  heroImageSrc: z.string().min(1),
  heroImageAlt: z.string(),
  specs: z.array(pricingSpecItemSchema).min(1).max(6),
});

export type PricingSpecItem = z.infer<typeof pricingSpecItemSchema>;
export type PricingConfig = z.infer<typeof pricingConfigSchema>;

export const PRICING_DEFAULT_CONFIG: PricingConfig = {
  eyebrow: "Phase I Release · Forest Enclave",
  subtitle: "Starting at",
  price: "₹ 24 Lakhs",
  priceNote: "All-inclusive boutique plot & nature sanctuary access",
  ctaLabel: "Book a Site Visit",
  ctaHref: "#book-visit",
  heroImageSrc: "/assets/images/sunlit-forest-estate.webp",
  heroImageAlt: "Golden-hour architectural nature retreat surrounded by sunlit pines",
  specs: [
    { id: "land-parcel", label: "Land Parcel", value: "2.5 Acres" },
    { id: "total-plots", label: "Total Plots", value: "54 Estates" },
    { id: "plot-size", label: "Plot Size", value: "100–186 sq. yds" },
    { id: "possession", label: "Possession", value: "Ready to Build" },
  ],
};
