import type { ComponentType } from "react";
import type { SectionRendererProps } from "@/types";
import type { NavbarConfig } from "./schema";
import { FloatingDrawerMegaNavbar } from "./variants/floating-drawer-mega";
import { FloatingPillMegaNavbar } from "./variants/floating-pill-mega";
import { GradientMegaBarNavbar } from "./variants/gradient-mega-bar";
import { ScrollMorphPillNavbar } from "./variants/scroll-morph-pill";

const NAVBAR_VARIANTS: Record<string, ComponentType<SectionRendererProps<NavbarConfig>>> = {
  "floating-pill-mega": FloatingPillMegaNavbar,
  "gradient-mega-bar": GradientMegaBarNavbar,
  "floating-drawer-mega": FloatingDrawerMegaNavbar,
  "scroll-morph-pill": ScrollMorphPillNavbar,
};

export function NavbarView(props: SectionRendererProps<NavbarConfig>) {
  const Variant = NAVBAR_VARIANTS[props.variantId] ?? FloatingPillMegaNavbar;
  return <Variant {...props} />;
}
