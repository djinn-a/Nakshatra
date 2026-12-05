import { z } from "zod";

export const applicationItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
});

export const applicationsConfigSchema = z.object({
  eyebrow: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  imageSrc: z.string().min(1),
  imageAlt: z.string().min(1),
  applications: z.array(applicationItemSchema).min(2).max(8),
});

export type ApplicationItemData = z.infer<typeof applicationItemSchema>;
export type ApplicationsConfig = z.infer<typeof applicationsConfigSchema>;

export const APPLICATIONS_DEFAULT_CONFIG: ApplicationsConfig = {
  eyebrow: "Why It Works",
  title: "One Pipe, Many Practical Applications",
  description:
    "From essential water networks to demanding industrial sites, our HDPE pipes suit projects with varied flow and installation requirements.",
  imageSrc: "/assets/images/river-valley-mist-dawn.webp",
  imageAlt: "HDPE Pipes Applications",
  applications: [
    { id: "01", title: "Water Supply Networks", description: "Our HDPE water supply pipes move water through distribution systems for municipal, residential and commercial requirements." },
    { id: "02", title: "Agriculture and Irrigation", description: "Our HDPE irrigation pipes connect water sources to irrigation systems across farms and agricultural fields." },
    { id: "03", title: "Industrial Fluid Transfer", description: "For suitable industrial applications, our HDPE pipes offer corrosion resistance and dependable fluid conveyance in demanding operating environments." },
    { id: "04", title: "Infrastructure and Utilities", description: "Our HDPE pipes support underground water distribution and utility networks across municipal and infrastructure projects." },
  ],
};
