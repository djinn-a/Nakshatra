// Single responsibility: Renders the mobile/tablet (< 1024px) sticky header and 3D stacked 4-card deck.

import { HARMONY_HEADING } from "../constants/harmony-deck.data";
import type { HarmonyCardItem } from "../constants/harmony-deck.types";
import mStyles from "../styles/harmony-mobile.module.css";
import { HarmonyMobileRow } from "./harmony-mobile-row";

interface HarmonyMobileSectionProps {
  readonly cards: readonly HarmonyCardItem[];
}

export function HarmonyMobileSection({ cards }: HarmonyMobileSectionProps) {
  return (
    <div data-hd-mobile="" className={`${mStyles.mStickyViewport} lg:hidden`}>
      <div className={mStyles.mSection}>
        <header className={mStyles.mHeader}>
          <div className={mStyles.mTitleGroup}>
            <h2 className={mStyles.mTitle}>{HARMONY_HEADING.title}</h2>
            <p className={mStyles.mSubtitle}>{HARMONY_HEADING.description}</p>
          </div>
        </header>

        <div className={mStyles.mDeckStage}>
          {cards.map((item, index) => (
            <HarmonyMobileRow key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
