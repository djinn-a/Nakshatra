// Single responsibility: Zod config schema and YashPipe tarpaulin defaults for CTA section.
import { z } from "zod";

export const ctaBadgeSchema = z.object({ id: z.string().min(1), label: z.string().min(1), iconType: z.enum(["irrigation", "industrial", "water-supply", "selection", "bulk", "custom"]) });
export const ctaFeatureCardSchema = z.object({ imageSrc: z.string().min(1), title: z.string().min(1), description: z.string().min(1), linkText: z.string().min(1), linkHref: z.string().min(1) });

export const ctaConfigSchema = z.object({
  eyebrowText: z.string().min(1),
  titleDesktop: z.string().min(1),
  titleMobile: z.string().min(1),
  descriptionDesktop: z.string().min(1),
  descriptionMobile: z.string().min(1),
  ctaText: z.string().min(1),
  ctaHref: z.string().min(1),
  bgImageDesktopSrc: z.string().min(1),
  bgImageMobileSrc: z.string().min(1),
  mockupImageSrc: z.string().min(1),
  badges: z.array(ctaBadgeSchema).min(1).max(3),
  card: ctaFeatureCardSchema,
});

export type CtaBadgeItem = z.infer<typeof ctaBadgeSchema>;
export type CtaFeatureCard = z.infer<typeof ctaFeatureCardSchema>;
export type CtaCardData = CtaFeatureCard;
export type CtaConfig = z.infer<typeof ctaConfigSchema>;

export const CTA_DEFAULT_CONFIG: CtaConfig = {
  eyebrowText: "GET STARTED",
  titleDesktop: "Find the Right Protective Films & Liners for Your Application",
  titleMobile: "Let's Build Stronger Infrastructure Together Contact Our Experts!",
  descriptionDesktop: "Every project has different containment and protection requirements. Tell us what you need, and our team will help you select the right tarpaulin, film, or liner.",
  descriptionMobile: "Our HDPE pond liners, geomembranes, and industrial films deliver reliable protection across agriculture, water containment, and industrial applications.",
  ctaText: "Request a Quote",
  ctaHref: "#contactus",
  bgImageDesktopSrc: "/assets/tarpaulin/get-started-bg-desktop.webp",
  bgImageMobileSrc: "/assets/tarpaulin/get-started-bg-mobile.png",
  mockupImageSrc: "/assets/tarpaulin/get-started-mockup.svg",
  badges: [
    { id: "irrigation", label: "Irrigation", iconType: "irrigation" },
    { id: "industrial", label: "Industrial", iconType: "industrial" },
    { id: "water-supply", label: "Water Containment", iconType: "water-supply" },
  ],
  card: { imageSrc: "/assets/tarpaulin/get-started-card.svg", title: "Pond & Canal Lining", description: "Durable HDPE pond liners and geomembranes for reliable water retention and seepage control.", linkText: "See more", linkHref: "#hdpe-pond-liner" },
};
