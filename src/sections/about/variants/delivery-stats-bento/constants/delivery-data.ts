// Single responsibility: Default narrative, local bento images, and stat pills for Delivery Stats Bento.
import { ABOUT_DEFAULT_CONFIG, type AboutConfig } from "../../../schema";

export type DeliveryStat = { value: string; label: string; iconPath: string };

export type DeliveryBentoData = {
  heading: string;
  paragraphs: string[];
  mainImage: string;
  mainImageEyebrow: string;
  mainImageTitle: string;
  mainImageDesc: string;
  bottomLeftImage: string;
  bottomLeftText: string;
  bottomRightImage: string;
  bottomRightText: string;
  stats: DeliveryStat[];
};

export const DELIVERY_BENTO_DEFAULTS: DeliveryBentoData = {
  heading: "One challenge. The right combination of expertise.",
  paragraphs: [
    "Your priorities rarely sit in one technology category. A customer-experience programme may need Salesforce, integration, data and application engineering. A cloud modernisation may need security, platform expertise and managed support from day one.",
    "We bring the disciplines together around the outcome — with a delivery approach that stays focused and grows as the opportunity develops.",
  ],
  mainImage: "/assets/images/pine-valley-dusk-cabin.webp",
  mainImageEyebrow: "OUR VISION",
  mainImageTitle: "Upscale your technology.",
  mainImageDesc: "Unlock potential. Accelerate growth. Lead what's next.",
  bottomLeftImage: "/assets/images/stone-poolside-sanctuary.webp",
  bottomLeftText: "Secure what matters",
  bottomRightImage: "/assets/images/evergreen-glass-retreat.webp",
  bottomRightText: "Modernise with confidence",
  stats: [
    { value: "98%", label: "Client satisfaction", iconPath: "/assets/solutions/stat-shield.svg" },
    { value: "25+", label: "Industries served", iconPath: "/assets/solutions/stat-community.svg" },
    { value: "10+", label: "Years of experience", iconPath: "/assets/solutions/stat-rocket.svg" },
  ],
};

export function resolveDeliveryBentoData(config: AboutConfig): DeliveryBentoData {
  const merged = { ...ABOUT_DEFAULT_CONFIG, ...config };
  const useCustom = merged.heading !== ABOUT_DEFAULT_CONFIG.heading;
  return { ...DELIVERY_BENTO_DEFAULTS, heading: useCustom ? merged.heading : DELIVERY_BENTO_DEFAULTS.heading };
}
