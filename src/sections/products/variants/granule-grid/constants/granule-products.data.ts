// Single responsibility: Default 7-polymer Granule catalog & backward-safe ProductsConfig resolver.
import { PRODUCTS_DEFAULT_CONFIG, type ProductItem, type ProductsConfig } from "../../../schema";

export const GRANULE_PRODUCTS_DEFAULTS: readonly ProductItem[] = [
  { id: "r-pp-granule", title: "r-PP Granule", description: "Recycled polypropylene granules for moulding, extrusion and manufacturing applications requiring practical processability and consistent material performance.", imageSrc: "/assets/granules/r-pp-granule.webp", learnMoreHref: "#r-pp-granule" },
  { id: "ldpe-granule", title: "LDPE Granule", description: "Flexible polyethylene granules for film extrusion, packaging products, bags and other applications requiring adaptable plastic material.", imageSrc: "/assets/granules/ldpe-granule.webp", learnMoreHref: "#ldpe-granule" },
  { id: "hdpe-granule", title: "HDPE Granule", description: "Strong polyethylene granules for pipes, containers and moulded products requiring rigidity, toughness and dependable processing performance.", imageSrc: "/assets/granules/hdpe-granule.webp", learnMoreHref: "#hdpe-granule" },
  { id: "ld-nylon-granule", title: "LD-Nylon Granule", description: "Nylon granules for engineering applications requiring mechanical strength, wear resistance and dependable performance under demanding operating conditions.", imageSrc: "/assets/granules/ld-nylon-granule.webp", learnMoreHref: "#ld-nylon-granule" },
  { id: "delrin-granule", title: "Delrin Granule", description: "Acetal engineering polymer granules for precision components requiring dimensional stability, stiffness and low-friction performance in suitable applications.", imageSrc: "/assets/granules/delrin-granule.webp", learnMoreHref: "#delrin-granule" },
  { id: "abs-granule", title: "ABS Granule", description: "ABS engineering plastic granules for durable components requiring impact resistance, rigidity and consistent performance across manufacturing applications.", imageSrc: "/assets/granules/abs-granule.webp", learnMoreHref: "#abs-granule" },
  { id: "tpu-granules", title: "TPU Granules", description: "Thermoplastic polyurethane granules for flexible products requiring elasticity, abrasion resistance and resilience across specialised manufacturing applications.", imageSrc: "/assets/granules/tpu-granules.webp", learnMoreHref: "#tpu-granules" },
];

const DEFAULT_DESC =
  "From recycled polypropylene to engineering polymers, our granule range serves extrusion, moulding, packaging, automotive, consumer goods and industrial manufacturing requirements.";

export function resolveGranuleProductsConfig(c: ProductsConfig) {
  const isDefault = c.heading === PRODUCTS_DEFAULT_CONFIG.heading;
  return {
    eyebrow: isDefault ? "Our Products" : (c.eyebrow || "Our Products"),
    heading: isDefault ? "Our Polymer Range" : c.heading,
    descriptionDesktop: isDefault ? DEFAULT_DESC : c.descriptionDesktop,
    descriptionMobile: isDefault ? DEFAULT_DESC : c.descriptionMobile,
    products: isDefault || !Array.isArray(c.products) || c.products.length === 0 ? GRANULE_PRODUCTS_DEFAULTS : c.products,
  };
}
