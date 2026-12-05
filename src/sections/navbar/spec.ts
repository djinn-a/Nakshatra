import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified, visualRef } from "../shared/spec-helpers";
import type { NavbarConfig } from "./schema";

export function resolveNavbarSpec(ctx: SpecResolveContext<NavbarConfig>): SectionSpec {
  return {
    layout: verified("TopBar (#011D46) + Floating Pill Navbar (max-w-7xl) with desktop Mega-Menu & 3-state Mobile Drawer"),
    containerWidth: verified("Full-bleed TopBar + max-w-7xl (1280px) floating pill nav"),
    heightPolicy: visualRef("auto / pinned fixed overlay on scroll"),
    alignment: verified("space-between header row; 250px sidebar + 2-col product grid in desktop mega-menu"),
    spacing: verified("TopBar px-4 lg:px-12 py-2; Nav pill px-4/6/8 py-2/3; rounded-[32px] mobile / rounded-[40px] desktop"),
    typography: verified("Uppercase bold 16px nav links; 24px/20px semibold mega-menu headings; 10px->16px TopBar"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("1px border-[#E8F1FF]/80 (light) -> border-[#011D46] (blue)"),
    effects: verified("RAF scroll pinning + Light/Blue theme flip past Hero & back over Footer; 180ms mega-menu fade; 240ms hamburger-to-X & mobile drawer; 280ms CSS grid-row accordion"),
    media: null,
    elementHierarchy: verified(["top-bar", "logo", "nav-links", "cta-button", "category-mega-menu", "mobile-drawer"]),
    responsiveRules: verified("Mobile 3-state full-screen drawer (<1024px) with inline category accordion + product drill-down; Desktop pill + hover mega-menu (>=1024px)"),
  };
}
