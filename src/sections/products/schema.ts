import { z } from "zod";

export const productItemSchema = z.object({ id: z.string().min(1), title: z.string().min(1), description: z.string().min(1), imageSrc: z.string().min(1), learnMoreHref: z.string().min(1) });
export const productsConfigSchema = z.object({
  eyebrow: z.string().min(1),
  heading: z.string().min(1),
  descriptionDesktop: z.string().min(1),
  descriptionMobile: z.string().min(1),
  products: z.array(productItemSchema).min(1).max(12),
});

export type ProductItem = z.infer<typeof productItemSchema>;
export type ProductsConfig = z.infer<typeof productsConfigSchema>;

export const PRODUCTS_DEFAULT_CONFIG: ProductsConfig = {
  eyebrow: "OUR PRODUCTS",
  heading: "The Right Pipe for Every Practical Requirement",
  descriptionDesktop: "From water supply and drainage to irrigation and cable protection, each pipe serves a distinct purpose across everyday infrastructure and industry.",
  descriptionMobile: "From water supply and drainage to irrigation and cable protection, each pipe serves a distinct purpose across everyday infrastructure and industry.",
  products: [
    { id: "hdpe-pipes", title: "HDPE Pipes", description: "Built for demanding applications, our HDPE pipes offer lasting durability, corrosion resistance and dependable water flow.", imageSrc: "/assets/images/scenic-foothills-highway.webp", learnMoreHref: "#hdpe-pipes" },
    { id: "plb-hdpe-ducts", title: "HDPE PLB Ducts", description: "Protect valuable optical fibre cables with robust PLB ducts designed for reliable, long-term telecom network performance.", imageSrc: "/assets/images/green-institutional-campus.webp", learnMoreHref: "#plb-hdpe-ducts" },
    { id: "mdpe-pipes", title: "MDPE Pipes", description: "Designed for reliable water distribution, our MDPE pipes combine flexibility, corrosion resistance and lasting performance.", imageSrc: "/assets/images/river-valley-mist-dawn.webp", learnMoreHref: "#mdpe-pipes" },
    { id: "perforated-hdpe-pipes", title: "Perforated HDPE Pipes", description: "Efficient drainage starts with durable, corrosion-resistant perforated HDPE pipes built for dependable water management.", imageSrc: "/assets/images/misty-mountain-lake.webp", learnMoreHref: "#perforated-hdpe-pipes" },
    { id: "ldpe-lapeta-pipes", title: "LDPE Lapeta Pipes", description: "Flexible, lightweight and easy to handle, our LDPE lapeta pipes simplify irrigation across agricultural fields.", imageSrc: "/assets/images/aerial-green-meadow-plots.webp", learnMoreHref: "#ldpe-lapeta-pipes" },
    { id: "sprinkler-pipes", title: "Sprinkler Pipes", description: "Support efficient irrigation with durable sprinkler pipes designed for dependable water delivery across agricultural fields.", imageSrc: "/assets/images/sunlit-forest-estate.webp", learnMoreHref: "#sprinkler-pipes" },
  ],
};
