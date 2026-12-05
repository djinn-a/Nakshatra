// Single responsibility: Theme-adaptive Pure-CSS scroll-driven About Cards Reveal variant with outgoing card bridge.

import type { SectionRendererProps } from "@/types";
import { ABOUT_DEFAULT_CONFIG, type AboutConfig } from "../../schema";
import { AboutParagraph } from "./components/about-paragraph";
import { AboutPill } from "./components/about-pill";
import { CardsGrid } from "./components/cards-grid";
import { ABOUT_CARDS_DATA } from "./constants/about-cards.data";
import { resolveAboutThemeVars } from "./constants/about-theme";
import mStyles from "./styles/about-mobile.module.css";
import trackStyles from "./styles/about-track.module.css";

export function CardsRevealAbout({ config, theme, surface, resolvedTokens }: SectionRendererProps<AboutConfig>) {
  const c = { ...ABOUT_DEFAULT_CONFIG, ...config };
  const phrases = c.highlightPhrases.split(",").map((s) => s.trim()).filter(Boolean);
  const vars = resolveAboutThemeVars(theme, surface, resolvedTokens);

  return (
    <section
      aria-label={c.badgeLabel}
      style={vars}
      className={`${trackStyles.cardsTrack} ${mStyles.mTrack} w-full bg-(--ar-bg) transition-colors duration-300`}
    >
      <div className={`${trackStyles.cardsStage} ${mStyles.mStage} relative w-full pt-0 pb-0 lg:pt-20 lg:pb-8`}>
        <div
          className={`${trackStyles.stageInner} ${mStyles.mStageInner} mx-auto flex h-full w-full flex-col items-center justify-center px-4 lg:h-auto lg:flex-row lg:items-start lg:justify-between lg:px-0`}
        >
          <AboutPill label={c.badgeLabel} />
          <div className="mt-3 flex w-full flex-col items-center gap-8 sm:mt-4 lg:mt-0 lg:w-[923.2px] lg:flex-none lg:shrink-0 lg:items-stretch lg:justify-between lg:gap-0">
            <AboutParagraph text={c.heading} highlightPhrases={phrases} />
            <CardsGrid cards={ABOUT_CARDS_DATA} />
          </div>
        </div>
      </div>
    </section>
  );
}
