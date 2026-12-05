import type { ComponentType } from "react";
import type { SectionRendererProps } from "@/types";
import type { FooterConfig } from "./schema";
import { CanopySilhouetteFooter } from "./variants/canopy-silhouette-footer";
import { FloatingCardMediaFooter } from "./variants/floating-card-media-footer";
import { GlassmorphicBackdropFooter } from "./variants/glassmorphic-backdrop";
import { RoundedCtaWatermarkFooter } from "./variants/rounded-cta-watermark-footer";

const FOOTER_VARIANTS: Record<string, ComponentType<SectionRendererProps<FooterConfig>>> = {
  "glassmorphic-backdrop": GlassmorphicBackdropFooter,
  "floating-card-media-footer": FloatingCardMediaFooter,
  "rounded-cta-watermark-footer": RoundedCtaWatermarkFooter,
  "canopy-silhouette-footer": CanopySilhouetteFooter,
};

export function FooterView(props: SectionRendererProps<FooterConfig>) {
  const Variant = FOOTER_VARIANTS[props.variantId] ?? GlassmorphicBackdropFooter;
  return <Variant {...props} />;
}
