// Single responsibility: Renders the 2x4 choreographed card grid and emits data-bridge-out="card" on the 8th card.

import type { AboutCardItem } from "../constants/about-cards.data";
import gridStyles from "../styles/about-grid.module.css";
import mGrid from "../styles/about-mobile.module.css";
import { CardBox } from "./card-box";

export function CardsGrid({ cards }: { readonly cards: readonly AboutCardItem[] }) {
  const rowOne = cards.slice(0, 4);
  const rowTwo = cards.slice(4, 8);

  return (
    <div className={`${mGrid.mCardsPlacement} mt-0 w-full max-w-[360px] sm:max-w-[640px] md:max-w-[700px] lg:mt-4 lg:max-w-none`}>
      <div className={`${gridStyles.cardsArea} ${mGrid.mCardsArea} grid grid-cols-1 gap-3 sm:gap-4 lg:gap-(--gap,24px)`}>
        <div className={`${gridStyles.rowOne} ${mGrid.mRowOne} grid grid-cols-4 gap-2 sm:gap-3.5 lg:gap-(--gap,24px)`}>
          {rowOne.map((card, i) => (
            <CardBox
              key={card.id}
              card={card}
              animationClassName={i === 0 || i === 2 ? `${gridStyles.rowOneWaveOne} ${mGrid.mWaveOneOdd}` : `${gridStyles.rowOnePushed} ${mGrid.mWaveOneEven}`}
            />
          ))}
        </div>
        <div className={`${gridStyles.rowTwoWrapper} ${mGrid.mRowTwo} grid grid-cols-4 gap-2 sm:gap-3.5 lg:gap-(--gap,24px)`}>
          {rowTwo.map((card, i) => (
            <CardBox
              key={card.id}
              card={card}
              animationClassName={`${gridStyles.rowTwoPusher} ${mGrid.mWaveTwo}`}
              bridgeOut={i === rowTwo.length - 1 ? "card" : undefined}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
