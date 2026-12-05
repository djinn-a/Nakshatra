// Single responsibility: Visit & Direct Contact Cards defaults & config resolver.
import { CONTACT_DEFAULT_CONFIG, type ContactConfig } from "../../../schema";

export type VisitCardIconKey = "map-pin" | "mail" | "phone";

export interface VisitCardItem {
  readonly id: string;
  readonly title: string;
  readonly icon: VisitCardIconKey;
  readonly text: string;
  readonly href?: string;
}

export const VISIT_CARD_DECOR_SRC = "/assets/contact-us/card-decor.webp";
export const VISIT_MAP_IMAGE = {
  src: "/assets/contact-us/india-map.webp",
  alt: "Map showing facility and office locations across India",
} as const;

export function resolveVisitCardsData(config: Partial<ContactConfig>) {
  const merged: ContactConfig = { ...CONTACT_DEFAULT_CONFIG, ...config };
  const isDefaultHeading = merged.headingLine1 === CONTACT_DEFAULT_CONFIG.headingLine1;
  const phoneText = merged.phoneDisplay || "+91 78408 78508";
  const phoneHref = merged.phoneHref || `tel:${phoneText.replace(/[^0-9+]/g, "")}`;

  const cards: readonly VisitCardItem[] = [
    { id: "address", title: "Office Address", icon: "map-pin", text: "Plot No. -68, Badli Industrial Area, Phase 2, Samaypur, New Delhi, Delhi, 110042" },
    { id: "email", title: "Message Us", icon: "mail", text: "info@yashpolypipes.com", href: "mailto:info@yashpolypipes.com" },
    { id: "phone", title: "Call Us", icon: "phone", text: phoneText, href: phoneHref },
  ];

  return {
    heading: isDefaultHeading ? "Directly contact or visit us!" : merged.headingLine1,
    mapImage: VISIT_MAP_IMAGE,
    cards,
  };
}
