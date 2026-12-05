import type { ComponentType } from "react";
import type { SectionRendererProps } from "@/types";
import type { AboutConfig } from "./schema";
import { AboutProduct } from "./variants/about-product";
import { BentoShowcaseAbout } from "./variants/bento-showcase";
import { CardsRevealAbout } from "./variants/cards-reveal";
import { DeliveryStatsBentoAbout } from "./variants/delivery-stats-bento";
import { GroupStatsEditorialAbout } from "./variants/group-stats-editorial";
import { PerspectiveSplitAbout } from "./variants/perspective-split";
import { SplitNarrativeMediaAbout } from "./variants/split-narrative-media";

const ABOUT_VARIANTS: Record<string, ComponentType<SectionRendererProps<AboutConfig>>> = {
  "cards-reveal": CardsRevealAbout,
  "bento-showcase": BentoShowcaseAbout,
  "about-product": AboutProduct,
  "delivery-stats-bento": DeliveryStatsBentoAbout,
  "split-narrative-media": SplitNarrativeMediaAbout,
  "perspective-split": PerspectiveSplitAbout,
  "group-stats-editorial": GroupStatsEditorialAbout,
};

export function AboutView(props: SectionRendererProps<AboutConfig>) {
  const Variant = ABOUT_VARIANTS[props.variantId] ?? CardsRevealAbout;
  return <Variant {...props} />;
}
