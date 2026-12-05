import { defineSection } from "@/lib/registry";
import { NAVBAR_FIELDS } from "./fields";
import { NAVBAR_DEFAULT_CONFIG, navbarConfigSchema } from "./schema";
import { resolveNavbarSpec } from "./spec";

export const navbarSection = defineSection({
  id: "navbar",
  name: "Navbar",
  category: "navbar",
  description: "TopBar + scroll-pinned floating pill navbar with Light/Blue theme switching, desktop Mega-Menu, and 3-state Mobile Drawer.",
  variants: [
    {
      id: "floating-pill-mega",
      label: "Floating Pill Mega",
      layoutSummary: "TopBar + scroll-pinned pill nav, Light/Blue theme flip, desktop Mega-Menu & 3-state Mobile Drawer",
    },
    {
      id: "gradient-mega-bar",
      label: "Gradient Mega Bar",
      layoutSummary: "Utility TopBar + sticky gradient navbar with 30/70 3-col desktop MegaMenu and slide-down mobile accordion drawer",
    },
    { id: "floating-drawer-mega", label: "Floating Drawer Mega", layoutSummary: "Floating corner bar with accent menu toggle and fullscreen 2-col business mega drawer" },
    { id: "scroll-morph-pill", label: "Scroll Morph Pill", layoutSummary: "Scroll-morphing frosted pill navbar with tactile 3D push-button CTA, animated hamburger & safe-area mobile drawer" },
  ],
  fields: NAVBAR_FIELDS,
  configSchema: navbarConfigSchema,
  defaultConfig: NAVBAR_DEFAULT_CONFIG,
  resolveSpec: resolveNavbarSpec,
});
