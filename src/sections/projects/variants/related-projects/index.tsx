"use client";
// Single responsibility: Theme-adaptive Related Projects 2-column grid + mobile snap-carousel variant.

import type { SectionRendererProps } from "@/types";
import { PROJECTS_DEFAULT_CONFIG, type ProjectsConfig } from "../../schema";
import { RelatedHeader } from "./components/related-header";
import { RelatedMobileNav } from "./components/related-mobile-nav";
import { RelatedProjectCard } from "./components/related-project-card";
import { RELATED_HEADER_DEFAULT, RELATED_PROJECT_ITEMS } from "./constants/related-projects.data";
import { resolveRelatedThemeVars } from "./constants/related-theme";
import { useCarouselTrack } from "./hooks/use-carousel-track";

export function RelatedProjectsVariant({ config, theme, surface, resolvedTokens }: SectionRendererProps<ProjectsConfig>) {
  const c = { ...PROJECTS_DEFAULT_CONFIG, ...config };
  const isDefaultHeading =
    c.headingPrefix === PROJECTS_DEFAULT_CONFIG.headingPrefix &&
    c.headingAccent === PROJECTS_DEFAULT_CONFIG.headingAccent;
  const heading = isDefaultHeading ? RELATED_HEADER_DEFAULT : `${c.headingPrefix} ${c.headingAccent}`.trim();
  const vars = resolveRelatedThemeVars(theme, surface, resolvedTokens);
  const { trackRef, activeIndex, handleScroll, moveTo } = useCarouselTrack();

  return (
    <section
      aria-label={heading}
      style={vars}
      className="w-full overflow-hidden bg-[var(--rp-bg)] pt-12 pb-14 transition-colors duration-300 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-5 px-4 sm:gap-8 sm:px-8 lg:gap-[56px] lg:px-[60px]">
        <RelatedHeader heading={heading} />

        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="-mx-4 flex w-[calc(100%+2rem)] snap-x snap-mandatory gap-7 overflow-x-auto py-0 pr-4 pb-1 pl-6 scroll-pl-6 scroll-pr-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:w-full md:grid-cols-2 md:place-items-center md:gap-6 md:overflow-visible md:px-0 md:pb-0 md:scroll-p-0 lg:gap-[32px]"
        >
          {RELATED_PROJECT_ITEMS.map((project) => (
            <div key={project.id} className="w-[calc(100vw-80px)] max-w-[383px] shrink-0 snap-start md:w-full md:max-w-none">
              <RelatedProjectCard project={project} />
            </div>
          ))}
        </div>

        <RelatedMobileNav activeIndex={activeIndex} total={RELATED_PROJECT_ITEMS.length} onNavigate={moveTo} />
      </div>
    </section>
  );
}
