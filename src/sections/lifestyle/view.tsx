import type { ComponentType } from "react";
import type { SectionRendererProps } from "@/types";
import type { LifestyleConfig } from "./schema";
import { HarmonyDeckLifestyle } from "./variants/harmony-deck";
import { PanoramicCurtainLifestyle } from "./variants/panoramic-curtain";
import { StickyEditorialLifestyle } from "./variants/sticky-editorial";

const LIFESTYLE_VARIANTS: Record<string, ComponentType<SectionRendererProps<LifestyleConfig>>> = {
  "sticky-editorial": StickyEditorialLifestyle,
  "harmony-deck": HarmonyDeckLifestyle,
  "panoramic-curtain": PanoramicCurtainLifestyle,
};

export function LifestyleView(props: SectionRendererProps<LifestyleConfig>) {
  const Variant = LIFESTYLE_VARIANTS[props.variantId] ?? StickyEditorialLifestyle;
  return <Variant {...props} />;
}
