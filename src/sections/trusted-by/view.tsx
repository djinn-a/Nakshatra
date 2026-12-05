import type { ComponentType } from "react";
import type { SectionRendererProps } from "@/types";
import type { TrustedByConfig } from "./schema";
import { CredentialsBannerTrustedBy } from "./variants/credentials-banner";
import { InfiniteMarqueeTrustedBy } from "./variants/infinite-marquee";
import { PeekVideoTestimonialsTrustedBy } from "./variants/peek-video-testimonials";

const TRUSTED_BY_VARIANTS: Record<string, ComponentType<SectionRendererProps<TrustedByConfig>>> = {
  "infinite-marquee": InfiniteMarqueeTrustedBy,
  "peek-video-testimonials": PeekVideoTestimonialsTrustedBy,
  "credentials-banner": CredentialsBannerTrustedBy,
};

export function TrustedByView(props: SectionRendererProps<TrustedByConfig>) {
  const Variant = TRUSTED_BY_VARIANTS[props.variantId] ?? InfiniteMarqueeTrustedBy;
  return <Variant {...props} />;
}
