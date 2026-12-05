import type { ComponentType } from "react";
import type { SectionRendererProps } from "@/types";
import type { HeroConfig } from "./schema";
import { AboutGlassHero } from "./variants/about-glass-hero";
import { ArchPortalHero } from "./variants/arch-portal";
import { BentoExpandHero } from "./variants/bento-expand";
import { BlogHero } from "./variants/blog-hero";
import { CategoryWaveHero } from "./variants/category-wave";
import { CinematicTypewriterHero } from "./variants/cinematic-typewriter";
import { CollageSplitHero } from "./variants/collage-split-hero";
import { ContactWaveHero } from "./variants/contact-wave-hero";
import { CurvedSplitHero } from "./variants/curved-split";
import { CyberQuoteHero } from "./variants/cyber-quote-hero";
import { EnclaveGlassHero } from "./variants/enclave-glass";
import { GlassOverlayHero } from "./variants/glass-overlay-hero";
import { GranuleProductHero } from "./variants/granule-product-hero";
import { IndustrySplitHero } from "./variants/industry-split-hero";
import { NotchedEditorialHero } from "./variants/notched-editorial-hero";
import { ProductHero } from "./variants/product-hero";
import { SolutionsSplitHero } from "./variants/solutions-split-hero";
import { SplitContactHero } from "./variants/split-contact-hero";
import { TarpaulinProductHero } from "./variants/tarpaulin-product-hero";

const HERO_VARIANTS: Record<string, ComponentType<SectionRendererProps<HeroConfig>>> = {
  "arch-portal": ArchPortalHero,
  "enclave-glass": EnclaveGlassHero,
  "cinematic-typewriter": CinematicTypewriterHero,
  "bento-expand": BentoExpandHero,
  "curved-split": CurvedSplitHero,
  "category-wave": CategoryWaveHero,
  "product-hero": ProductHero,
  "tarpaulin-product-hero": TarpaulinProductHero,
  "granule-product-hero": GranuleProductHero,
  "blog-hero": BlogHero,
  "contact-wave-hero": ContactWaveHero,
  "about-glass-hero": AboutGlassHero,
  "split-contact-hero": SplitContactHero,
  "glass-overlay-hero": GlassOverlayHero,
  "solutions-split-hero": SolutionsSplitHero,
  "cyber-quote-hero": CyberQuoteHero,
  "industry-split-hero": IndustrySplitHero,
  "collage-split-hero": CollageSplitHero,
  "notched-editorial-hero": NotchedEditorialHero,
};

export function HeroView(props: SectionRendererProps<HeroConfig>) {
  const Variant = HERO_VARIANTS[props.variantId] ?? ArchPortalHero;
  return <Variant {...props} />;
}
