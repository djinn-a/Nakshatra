// Single responsibility: Verified SectionSpec resolver for Inquiry & Process Split variant.
import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { ContactConfig } from "../../../schema";

export function resolveInquiryProcessSpec(ctx: SpecResolveContext<ContactConfig>): SectionSpec {
  return {
    layout: verified("Asymmetric 5/12 soft-gradient inquiry form paired with 7/12 process steps card, 2x2 contact directory grid, and post-submit SuccessModal"),
    containerWidth: verified("max-w-[1440px] centered container with px-16px -> md:32px -> lg:60px"),
    heightPolicy: verified("Intrinsic content height; pb-56px -> md:80px"),
    alignment: verified("Stacked below 1024px (gap-32px); side-by-side 5/12 + 7/12 flex row at lg:1024px+ (gap-24px)"),
    spacing: verified("Form p-24px -> md:32px -> lg:40px; process card p-24px -> md:40px; 2x2 cards gap-12px -> md:24px"),
    typography: verified("Mulish font stack across labels, 10px/12px pills, 14px/20px process steps, and 10px/16px directory cards"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("24px rounded-card surfaces, 1px #DCE6F5 process border, 8px rounded inputs, and rounded-full interest pills"),
    effects: verified("Soft 166.84deg blue fade-out gradient cards, backdrop-blur SuccessModal overlay, and Light/Dark theme transitions"),
    media: { aspectRatio: verified("16px/20px crisp Lucide vector icons"), placement: verified("directory-card-leading-icon"), assetStatus: "ok" },
    elementHierarchy: verified(["inquiry-form-card", "interest-pills", "consent-checkboxes", "action-buttons-2col", "process-steps-card", "directory-2x2-grid", "success-modal"]),
    responsiveRules: verified("Form buttons & 2x2 directory cards stay grid-cols-2 on mobile; 5/12+7/12 split activates at 1024px; modal CTAs switch to row at 480px"),
  };
}
