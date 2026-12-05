"use client";
import type { SectionRendererProps } from "@/types";
import { NAVBAR_DEFAULT_CONFIG, type NavbarConfig } from "../../schema";
import { Header } from "./header";

export function FloatingPillMegaNavbar({ config }: SectionRendererProps<NavbarConfig>) {
  const c: NavbarConfig = { ...NAVBAR_DEFAULT_CONFIG, ...config };
  const navData = {
    logo: c.logo,
    cta: c.cta,
    categorySidebarHeading: c.categorySidebarHeading,
    categorySidebarHref: c.categorySidebarHref,
    learnMoreText: c.learnMoreText,
    items: c.items,
    categories: c.categories,
    a11y: c.a11y,
  };

  return <Header navData={navData} contactInfo={c.contactInfo} />;
}
