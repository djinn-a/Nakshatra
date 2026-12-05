// Single responsibility: Backward-safe config resolver for CollageNumberedGridApplications with Studio defaults.
import { APPLICATIONS_DEFAULT_CONFIG, type ApplicationItemData, type ApplicationsConfig } from "../../../schema";

const DEFAULT_LDPE_APPS: readonly ApplicationItemData[] = [
  { id: "01", title: "Agricultural Film Applications", description: "Flexible agricultural film supports crop covering and mulching, helping manage moisture and protect exposed surfaces." },
  { id: "02", title: "Packaging And Wrapping", description: "Protective packaging film provides flexible wrapping for goods, helping shield products from dust, moisture and handling." },
  { id: "03", title: "Construction Surface Protection", description: "Durable construction film covers materials and surfaces, limiting exposure to site debris, dust and moisture." },
  { id: "04", title: "Industrial Moisture Barriers", description: "Suitable film grades serve as reliable moisture barriers across industrial applications and concrete projects." },
];

export function resolveCollageConfig(config: ApplicationsConfig) {
  const c = { ...APPLICATIONS_DEFAULT_CONFIG, ...config };
  const isDefaultTitle = !c.title || c.title === APPLICATIONS_DEFAULT_CONFIG.title;
  const isDefaultDesc = !c.description || c.description === APPLICATIONS_DEFAULT_CONFIG.description;
  const isDefaultImg = !c.imageSrc || c.imageSrc === APPLICATIONS_DEFAULT_CONFIG.imageSrc;
  const hasCustomApps = Array.isArray(config.applications) && config.applications.length > 0 && config.applications[0]?.title !== APPLICATIONS_DEFAULT_CONFIG.applications[0]?.title;

  return {
    eyebrow: c.eyebrow || "Why It Works",
    title: isDefaultTitle ? "LDPE Films Across Real Applications" : c.title,
    description: isDefaultDesc
      ? "From protecting packaged goods to covering agricultural surfaces, flexible films offer practical performance across commercial and industrial operations."
      : c.description,
    applications: hasCustomApps ? c.applications : DEFAULT_LDPE_APPS,
    collageImages: {
      tile1: isDefaultImg ? "/assets/images/aerial-green-meadow-plots.webp" : c.imageSrc,
      tile2: "/assets/images/sunlit-forest-estate.webp",
      tile3: "/assets/images/scenic-foothills-highway.webp",
    },
    trustCard: {
      count: "100+",
      label: "Client Served",
      initials: ["AK", "RS", "PM", "VD"],
    },
  };
}
