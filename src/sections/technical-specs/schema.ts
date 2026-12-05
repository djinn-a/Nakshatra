import { z } from "zod";

export const technicalSpecsConfigSchema = z.object({
  eyebrow: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  visualMode: z.enum(["images", "placeholder"]),
  desktopImageSrc: z.string().min(1),
  mobileImageSrc: z.string().min(1),
  imageAlt: z.string().min(1),
  placeholderLabel: z.string().optional(),
});

export type TechnicalSpecsConfig = z.infer<typeof technicalSpecsConfigSchema>;

export const TECHNICAL_SPECS_DEFAULT_CONFIG: TechnicalSpecsConfig = {
  eyebrow: "Technical Details",
  title: "Product Specifications",
  description:
    "Explore the technical specifications of Yash Poly Pipes products, crafted with a focus on quality, durability,\nand reliable performance. Discover detailed product information, material properties, dimensions, and key\nspecifications to understand the features and capabilities of our diverse product range.",
  visualMode: "images",
  desktopImageSrc: "/assets/pipes/hdpe-tech-details-web.webp",
  mobileImageSrc: "/assets/pipes/hdpe-tech-details-mobile.webp",
  imageAlt: "HDPE pipe technical specifications diagram",
  placeholderLabel: "Technical specification diagram coming soon",
};
