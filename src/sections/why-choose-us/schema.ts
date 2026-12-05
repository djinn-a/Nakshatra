import { z } from "zod";

export const whyChooseUsCardSchema = z.object({
  id: z.string().min(1),
  number: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  imageSrc: z.string().min(1),
});

export const whyChooseUsConfigSchema = z.object({
  eyebrow: z.string().min(1),
  heading: z.string().min(1),
  description: z.string().min(1),
  cards: z.array(whyChooseUsCardSchema).min(1).max(6),
});

export type WhyChooseUsCardItem = z.infer<typeof whyChooseUsCardSchema>;
export type WhyChooseUsConfig = z.infer<typeof whyChooseUsConfigSchema>;

export const WHY_CHOOSE_US_DEFAULT_CONFIG: WhyChooseUsConfig = {
  eyebrow: "Why Choose Us",
  heading: "Why Discerning Clients Trust Our Craft & Architecture",
  description:
    "From certified structural engineering to dependable stewardship, we combine architectural expertise, material precision, and enduring quality.",
  cards: [
    {
      id: "standards", number: "01", title: "Quality Backed by Standards",
      description: "Every enclave is engineered to rigorous structural benchmarks with continuous material audits for consistent, enduring performance.",
      imageSrc: "/assets/images/cliffside-glass-pavilion.webp",
    },
    {
      id: "scale", number: "02", title: "Craftsmanship Built for Scale",
      description: "Across master-planned sanctuaries and multi-acre estates, we pair disciplined execution with seamless large-scale delivery.",
      imageSrc: "/assets/images/green-institutional-campus.webp",
    },
    {
      id: "bespoke", number: "03", title: "Bespoke Architectural Solutions",
      description: "From custom courtyard layouts to site-responsive facades, we adapt every specification around terrain, climate, and lifestyle.",
      imageSrc: "/assets/images/minimalist-courtyard-home.webp",
    },
    {
      id: "stewardship", number: "04", title: "Reliable Delivery & Stewardship",
      description: "Our dedicated engineering and operations teams ensure transparent milestones, punctual handover, and responsive long-term care.",
      imageSrc: "/assets/images/scenic-foothills-highway.webp",
    },
  ],
};
