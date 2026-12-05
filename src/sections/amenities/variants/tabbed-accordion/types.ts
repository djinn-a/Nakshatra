// Single responsibility: Domain interfaces for the Tabbed Accordion amenities variant.

export interface TabbedAmenityItem {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface TabbedAmenityGroup {
  id: string;
  label: string;
  items: readonly TabbedAmenityItem[];
}

export interface NotchClipIds {
  desktopId: string;
  mobileId: string;
}
