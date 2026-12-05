// Single responsibility: Product Hero default content & backward-safe HeroConfig resolver.
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../../schema";

export interface BreadcrumbItem { label: string; href?: string; isCurrent?: boolean; }
export interface HelpChatData { desktopName: string; mobileName: string; message: string; avatarSrc: string; }
export interface ClientServedData { count: string; label: string; avatars: readonly string[]; }
export interface ProductHeroData {
  breadcrumbItems: readonly BreadcrumbItem[];
  title: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  mainImageSrc: string;
  helpChat: HelpChatData;
  clientServed: ClientServedData;
}

const DEFAULT_DATA: ProductHeroData = {
  breadcrumbItems: [
    { label: "HOME", href: "#home" },
    { label: "CATEGORY", href: "#category" },
    { label: "PLASTIC TARPAULIN", isCurrent: true },
  ],
  title: "Plastic Tarpaulin & Films",
  description: "From agricultural covering to industrial protection, our plastic tarpaulins and films help safeguard materials, goods and surfaces during storage and handling.",
  ctaText: "Request a Quote",
  ctaHref: "#contactus",
  mainImageSrc: "/assets/tarpaulin/hero-main.webp",
  helpChat: { desktopName: "Shreya", mobileName: "Olivia", message: "Hi there! I need your help", avatarSrc: "/assets/tarpaulin/avatar-4.svg" },
  clientServed: {
    count: "100+",
    label: "Client Served",
    avatars: [
      "/assets/tarpaulin/avatar-1.svg",
      "/assets/tarpaulin/avatar-2.svg",
      "/assets/tarpaulin/avatar-3.svg",
      "/assets/tarpaulin/avatar-4.svg",
    ],
  },
};

export function resolveProductHeroData(config: HeroConfig): ProductHeroData {
  const title = config.heroTitle === HERO_DEFAULT_CONFIG.heroTitle ? DEFAULT_DATA.title : config.heroTitle;
  const description = config.visionBody === HERO_DEFAULT_CONFIG.visionBody ? DEFAULT_DATA.description : config.visionBody;
  const mainImageSrc = config.imageUrl === HERO_DEFAULT_CONFIG.imageUrl ? DEFAULT_DATA.mainImageSrc : config.imageUrl;
  return { ...DEFAULT_DATA, title, description, mainImageSrc };
}
