import { z } from "zod";

export const industryIconTypeSchema = z.enum(["agriculture", "infrastructure", "telecom", "industrial"]);

export const industryCardSchema = z.object({
  id: z.string().min(1),
  iconType: industryIconTypeSchema,
  title: z.string().min(1),
  description: z.string().min(1),
  imageSrc: z.string().min(1),
});

export const industriesConfigSchema = z.object({
  eyebrow: z.string().min(1),
  heading: z.string().min(1),
  description: z.string().min(1),
  speedSeconds: z.number().min(10).max(120),
  cards: z.array(industryCardSchema).min(1).max(12),
});

export type IndustryIconType = z.infer<typeof industryIconTypeSchema>;
export type IndustryCardItem = z.infer<typeof industryCardSchema>;
export type IndustriesConfig = z.infer<typeof industriesConfigSchema>;

export const INDUSTRIES_DEFAULT_CONFIG: IndustriesConfig = {
  eyebrow: "Industries We Serve",
  heading: "Solutions Engineered for Industries That Drive Progress",
  description: "From agriculture and infrastructure to telecom and manufacturing, we deliver dependable polymer solutions built around diverse industry requirements and applications.",
  speedSeconds: 35,
  cards: [
    { id: "agriculture", iconType: "agriculture", title: "Agriculture & Irrigation", description: "Efficient piping and film solutions supporting irrigation, water conveyance, crop protection and everyday agricultural requirements.", imageSrc: "/assets/images/aerial-green-meadow-plots.webp" },
    { id: "infrastructure", iconType: "infrastructure", title: "Infrastructure & Construction", description: "Durable piping, films and geomembranes designed for water systems, construction projects and essential infrastructure applications.", imageSrc: "/assets/images/scenic-foothills-highway.webp" },
    { id: "telecom", iconType: "telecom", title: "Telecom & Connectivity", description: "PLB ducts engineered to protect optical fibre networks, supporting broadband, telecom and modern connectivity infrastructure.", imageSrc: "/assets/images/green-institutional-campus.webp" },
    { id: "industrial", iconType: "industrial", title: "Industrial & Manufacturing", description: "Polymer products and piping solutions supporting industrial processes, manufacturing requirements, packaging and diverse commercial applications.", imageSrc: "/assets/images/cliffside-glass-pavilion.webp" },
  ],
};
