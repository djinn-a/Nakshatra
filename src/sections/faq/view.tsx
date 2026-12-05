import type { ComponentType } from "react";
import type { SectionRendererProps } from "@/types";
import type { FaqConfig } from "./schema";
import { BotanicalEditorialFaq } from "./variants/botanical-editorial";
import { SplitCardAccordionFaq } from "./variants/split-card-accordion";

const FAQ_VARIANTS: Record<string, ComponentType<SectionRendererProps<FaqConfig>>> = {
  "botanical-editorial": BotanicalEditorialFaq,
  "split-card-accordion": SplitCardAccordionFaq,
};

export function FaqView(props: SectionRendererProps<FaqConfig>) {
  const Variant = FAQ_VARIANTS[props.variantId] ?? BotanicalEditorialFaq;
  return <Variant {...props} />;
}
