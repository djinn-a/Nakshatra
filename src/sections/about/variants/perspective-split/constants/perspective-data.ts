// Single responsibility: Default brand-neutral data for Perspective Split About variant.
import { ABOUT_DEFAULT_CONFIG, type AboutConfig } from "../../../schema";

export interface PerspectiveSplitData {
  eyebrow: string;
  title: string;
  description: string;
  image: { src: string; alt: string };
}

const DEFAULT_PERSPECTIVE: PerspectiveSplitData = {
  eyebrow: "OUR PERSPECTIVE",
  title: "The challenges often connect",
  description:
    "Improving a customer journey can require better data and integration. Modernising a service can call for cloud, application engineering and security. We help connect those disciplines so you can make progress without losing the wider context.",
  image: {
    src: "/assets/images/evergreen-glass-retreat.webp",
    alt: "Connected glass architecture representing cross-disciplinary perspective",
  },
};

export function resolvePerspectiveData(config: AboutConfig): PerspectiveSplitData {
  const cfg = { ...ABOUT_DEFAULT_CONFIG, ...config };
  const isDefault = cfg.heading === ABOUT_DEFAULT_CONFIG.heading;
  return {
    eyebrow: isDefault ? DEFAULT_PERSPECTIVE.eyebrow : cfg.badgeLabel,
    title: isDefault ? DEFAULT_PERSPECTIVE.title : cfg.heading,
    description: cfg.supportingText?.trim() ? cfg.supportingText : DEFAULT_PERSPECTIVE.description,
    image: {
      src: cfg.bannerImage?.trim() ? cfg.bannerImage : DEFAULT_PERSPECTIVE.image.src,
      alt: DEFAULT_PERSPECTIVE.image.alt,
    },
  };
}
