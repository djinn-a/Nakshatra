// Single responsibility: F5 specification resolver for the Related Projects variant.

import type { SectionSpec, SpecResolveContext } from "@/types";
import { verified } from "../../../../shared/spec-helpers";
import type { ProjectsConfig } from "../../../schema";

export function resolveRelatedProjectsSpec(ctx: SpecResolveContext<ProjectsConfig>): SectionSpec {
  return {
    layout: verified("2-column editorial project grid on desktop with horizontal snap-scroll carousel on mobile"),
    containerWidth: verified("Centered container max-w-[1440px] with px-4 sm:px-8 lg:px-[60px]"),
    heightPolicy: verified("Natural content height; cards aspect-[1.11] mobile / fixed 580px height from sm+"),
    alignment: verified("Centered header on mobile/tablet, left-aligned on lg+; bottom-left card editorial lockup"),
    spacing: verified("Section pb-14 sm:pb-24 lg:pb-28; grid gap-6 lg:gap-[32px]; mobile carousel gap-7"),
    typography: verified("Playfair Display 20px->48px heading & 16px->32px card titles + DM Sans 10px->16px body"),
    colors: verified(ctx.resolvedTokens),
    borders: verified("Card radius 8px mobile / 16px sm+; circular 32px mobile nav controls & pill CTA"),
    effects: verified("Hover image scale-105 (700ms ease-out), frosted-glass top-right pills & 20px backdrop-blur Coming Soon overlay"),
    media: { aspectRatio: verified("1.11 mobile / 644x580 desktop full-bleed cards"), placement: verified("full-bleed"), assetStatus: "ok" },
    elementHierarchy: verified(["editorial-heading", "project-cards-track", "frosted-pills", "coming-soon-teaser", "mobile-carousel-nav"]),
    responsiveRules: verified("Mobile (<md) horizontal snap carousel + Prev/Next nav + live counter; md+ 2-column CSS Grid"),
  };
}
