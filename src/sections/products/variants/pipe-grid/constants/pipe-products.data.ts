// Single responsibility: Default Pipes catalog fallback for Pipe Grid Products variant.
import { PRODUCTS_DEFAULT_CONFIG, type ProductItem, type ProductsConfig } from "../../../schema";

export const PIPE_PRODUCTS_DEFAULTS: readonly ProductItem[] = [
  { id: "hdpe-pipes", title: "HDPE Pipes", description: "Built for demanding applications, our HDPE pipes offer lasting durability, corrosion resistance and dependable water flow.", imageSrc: "/assets/images/scenic-foothills-highway.webp", learnMoreHref: "#hdpe-pipes" },
  { id: "plb-hdpe-ducts", title: "HDPE PLB Ducts", description: "Protect valuable optical fibre cables with robust PLB ducts designed for reliable, long-term telecom network performance.", imageSrc: "/assets/images/green-institutional-campus.webp", learnMoreHref: "#plb-hdpe-ducts" },
  { id: "mdpe-pipes", title: "MDPE Pipes", description: "Designed for reliable water distribution, our MDPE pipes combine flexibility, corrosion resistance and lasting performance.", imageSrc: "/assets/images/river-valley-mist-dawn.webp", learnMoreHref: "#mdpe-pipes" },
  { id: "perforated-hdpe-pipes", title: "Perforated HDPE Pipes", description: "Efficient drainage starts with durable, corrosion-resistant perforated HDPE pipes built for dependable water management.", imageSrc: "/assets/images/misty-mountain-lake.webp", learnMoreHref: "#perforated-hdpe-pipes" },
  { id: "ldpe-lapeta-pipes", title: "LDPE Lapeta Pipes", description: "Flexible, lightweight and easy to handle, our LDPE lapeta pipes simplify irrigation across agricultural fields.", imageSrc: "/assets/images/aerial-green-meadow-plots.webp", learnMoreHref: "#ldpe-lapeta-pipes" },
  { id: "sprinkler-pipes", title: "Sprinkler Pipes", description: "Support efficient irrigation with durable sprinkler pipes designed for dependable water delivery across agricultural fields.", imageSrc: "/assets/images/sunlit-forest-estate.webp", learnMoreHref: "#sprinkler-pipes" },
];

export function resolvePipeProductsConfig(c: ProductsConfig) {
  const isSchemaDefault = c.heading === PRODUCTS_DEFAULT_CONFIG.heading;
  return {
    eyebrow: c.eyebrow || "OUR PRODUCTS",
    heading: isSchemaDefault ? "The Right Pipe for Every Practical Requirement" : c.heading,
    descriptionDesktop: isSchemaDefault
      ? "From water supply and drainage to irrigation and cable protection, each pipe serves a distinct purpose across everyday infrastructure and industry."
      : c.descriptionDesktop,
    descriptionMobile: isSchemaDefault
      ? "From water supply and drainage to irrigation and cable protection, each pipe serves a distinct purpose across everyday infrastructure and industry."
      : c.descriptionMobile,
    products: isSchemaDefault || !Array.isArray(c.products) || c.products.length === 0 ? PIPE_PRODUCTS_DEFAULTS : c.products,
  };
}
