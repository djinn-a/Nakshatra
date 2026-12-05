import type { ComponentType } from "react";
import type { SectionRendererProps } from "@/types";
import type { SiteMapConfig } from "./schema";
import { OrbitalExpandSiteMap } from "./variants/orbital-expand";

const SITE_MAP_VARIANTS: Record<string, ComponentType<SectionRendererProps<SiteMapConfig>>> = {
  "orbital-expand": OrbitalExpandSiteMap,
};

export function SiteMapView(props: SectionRendererProps<SiteMapConfig>) {
  const Variant = SITE_MAP_VARIANTS[props.variantId] ?? OrbitalExpandSiteMap;
  return <Variant {...props} />;
}
