"use client";

// Single responsibility: Team Carousel section with split header, peek track & expandable bio cards.
import type { SectionRendererProps } from "@/types";
import type { TeamConfig } from "../../schema";
import { TeamCarouselControls } from "./components/team-carousel-controls";
import { TeamHeader } from "./components/team-header";
import { TeamMemberCard } from "./components/team-member-card";
import { resolveTeamCarouselData } from "./constants/team-carousel-data";
import { resolveTeamThemeVars } from "./constants/team-carousel-theme";
import { useScrollSnapCarousel } from "./hooks/use-scroll-snap-carousel";
import styles from "./styles/team-carousel-layout.module.css";

export function TeamCarousel({
  config,
  theme,
  surface,
}: Readonly<SectionRendererProps<TeamConfig>>) {
  const data = resolveTeamCarouselData(config);
  const themeVars = resolveTeamThemeVars(theme, surface);
  const carousel = useScrollSnapCarousel(data.members.length);

  return (
    <section aria-label={data.heading} style={themeVars} className={styles.section}>
      <div className={styles.container}>
        <TeamHeader eyebrow={data.eyebrow} heading={data.heading} description={data.description} />
        <div ref={carousel.scrollerRef} onScroll={carousel.onScrollerScroll} className={styles.track}>
          {data.members.map((member) => (
            <TeamMemberCard key={member.id} member={member} slotClassName={styles.cardSlot} />
          ))}
        </div>
        {carousel.hasOverflow ? (
          <TeamCarouselControls
            count={carousel.pageCount}
            activeIndex={carousel.activeIndex}
            canPrev={carousel.canPrev}
            canNext={carousel.canNext}
            onPrev={carousel.scrollPrev}
            onNext={carousel.scrollNext}
            onDotClick={carousel.scrollToIndex}
          />
        ) : null}
      </div>
    </section>
  );
}
