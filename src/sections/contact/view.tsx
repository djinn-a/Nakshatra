import type { ComponentType } from "react";
import type { SectionRendererProps } from "@/types";
import type { ContactConfig } from "./schema";
import { InquiryProcessSplitContact } from "./variants/inquiry-process-split";
import { SplitPebbleContact } from "./variants/split-pebble-form";
import { StandaloneFormContact } from "./variants/standalone-form";
import { VideoContactSection } from "./variants/video-contact";
import { VisitCardsContact } from "./variants/visit-cards";

const CONTACT_VARIANTS: Record<string, ComponentType<SectionRendererProps<ContactConfig>>> = {
  "video-contact": VideoContactSection,
  "standalone-form": StandaloneFormContact,
  "visit-cards": VisitCardsContact,
  "split-pebble-form": SplitPebbleContact,
  "inquiry-process-split": InquiryProcessSplitContact,
};

export function ContactView(props: SectionRendererProps<ContactConfig>) {
  const Variant = CONTACT_VARIANTS[props.variantId] ?? VideoContactSection;
  return <Variant {...props} />;
}
