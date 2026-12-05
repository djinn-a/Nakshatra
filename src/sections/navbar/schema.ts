import { z } from "zod";
const socialSchema = z.object({ platform: z.enum(["facebook", "instagram", "linkedin", "youtube"]), url: z.string() });
const productSchema = z.object({ id: z.string(), title: z.string(), description: z.string(), imageSrc: z.string(), learnMoreHref: z.string() });
const categorySchema = z.object({ id: z.string(), title: z.string(), description: z.string(), imageSrc: z.string(), href: z.string(), products: z.array(productSchema) });
const navItemSchema = z.object({ id: z.string(), label: z.string(), mobileLabel: z.string(), href: z.string(), hasMegaMenu: z.boolean().optional() });
export const navbarConfigSchema = z.object({
  logo: z.object({ href: z.string(), lightSrc: z.string(), blueSrc: z.string(), alt: z.string(), ariaLabel: z.string() }),
  cta: z.object({ label: z.string(), href: z.string() }),
  categorySidebarHeading: z.string(), categorySidebarHref: z.string(), learnMoreText: z.string(),
  items: z.array(navItemSchema), categories: z.array(categorySchema),
  a11y: z.object({ openMenu: z.string(), closeMenu: z.string(), backToCategories: z.string() }),
  contactInfo: z.object({ locationLabel: z.string(), locations: z.array(z.string()), emailLabel: z.string(), email: z.string().optional(), socials: z.array(socialSchema) }),
});
export type NavbarConfig = z.infer<typeof navbarConfigSchema>;
const img = (file: string) => `/assets/images/${file}.webp`;
const prod = (id: string, title: string, description: string, file: string) => ({ id, title, description, imageSrc: img(file), learnMoreHref: `/products/${id}` });
const cat = (id: string, title: string, description: string, file: string, products: ReturnType<typeof prod>[]) => ({ id, title, description, imageSrc: img(file), href: `/category/${id}`, products });
export const NAVBAR_DEFAULT_CONFIG: NavbarConfig = {
  logo: { href: "/", lightSrc: "/logo-dark.svg", blueSrc: "/logo-white.svg", alt: "Brand Logo", ariaLabel: "Go to homepage" },
  cta: { label: "Get Started", href: "/contact" },
  categorySidebarHeading: "All Products", categorySidebarHref: "/products", learnMoreText: "Learn More",
  items: [
    { id: "home", label: "Home", mobileLabel: "Home", href: "/" }, { id: "products", label: "Products", mobileLabel: "Products", href: "/products", hasMegaMenu: true },
    { id: "about", label: "About", mobileLabel: "About Us", href: "/about" }, { id: "blogs", label: "Blogs", mobileLabel: "Blogs", href: "/blogs" }, { id: "contact", label: "Contact", mobileLabel: "Contact Us", href: "/contact" },
  ],
  categories: [
    cat("pipes", "Polymer Pipes", "High-durability industrial & agricultural piping systems.", "sunlit-forest-estate", [
      prod("hdpe-pipes", "HDPE Pipes", "Flexible, corrosion-resistant pipes for water supply.", "foothills-residential-villa"),
      prod("upvc-pipes", "uPVC Pipes", "Rigid pressure piping for plumbing and borewells.", "timber-forest-villa"),
      prod("cpvc-pipes", "cPVC Pipes", "Heat-resistant hot & cold potable water plumbing lines.", "minimalist-courtyard-home"),
      prod("column-pipes", "Column Pipes", "High-tensile submersible pump riser pipes for deep wells.", "cedar-ridge-overlook"),
    ]),
    cat("tarpaulins", "Tarpaulins", "UV-stabilized heavy-duty multilayer tarpaulin sheets.", "alpine-ridge-sunrise", [
      prod("agri-tarpaulins", "Agri Tarpaulins", "Waterproof crop protection for all weather conditions.", "aerial-green-meadow-plots"),
      prod("truck-covers", "Truck Covers", "Tear-resistant reinforced covers for logistics fleets.", "scenic-foothills-highway"),
      prod("pond-liners", "Pond Liners", "Leak-proof geomembrane sheets for farm water storage.", "misty-mountain-lake"),
    ]),
    cat("fittings", "Fittings & Valves", "Precision-molded joints, couplers, and flow control.", "cliffside-glass-pavilion", [
      prod("molded-fittings", "Molded Fittings", "Leak-free elbows, tees, and reducers for pressure lines.", "evergreen-glass-retreat"),
      prod("compression-couplers", "Compression Couplers", "Quick-lock HDPE mechanical joints for field assembly.", "green-institutional-campus"),
      prod("ball-valves", "Ball Valves", "Heavy-duty quarter-turn shutoff valves for high flow.", "mountain-garden-residence"),
    ]),
    cat("irrigation", "Drip & Irrigation", "Smart micro-irrigation kits for maximum crop yield.", "river-valley-mist-dawn", [
      prod("drip-laterals", "Inline Drip Laterals", "Uniform emitter spacing for water-saving row crops.", "golden-coastal-horizon"),
      prod("sprinklers", "Sprinkler Systems", "Quick-connect HDPE pipes with brass & polymer nozzles.", "pine-valley-dusk-cabin"),
    ]),
  ],
  a11y: { openMenu: "Open navigation menu", closeMenu: "Close navigation menu", backToCategories: "Back to categories" },
  contactInfo: { locationLabel: "Locations:", locations: ["Ahmedabad", "Mumbai", "Delhi"], emailLabel: "Email:", email: "info@example.com", socials: [{ platform: "facebook", url: "https://facebook.com" }, { platform: "instagram", url: "https://instagram.com" }, { platform: "linkedin", url: "https://linkedin.com" }, { platform: "youtube", url: "https://youtube.com" }] },
};
