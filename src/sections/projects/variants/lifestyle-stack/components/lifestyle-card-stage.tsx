import type { LifestyleCardItem } from "../../../schema";
import cardStyles from "../styles/lifestyle-cards.module.css";
import mStyles from "../styles/lifestyle-mobile.module.css";
import { LifestyleSlideCard } from "./lifestyle-slide-card";

const CARD_CLASSES = [
  `${cardStyles.v2Card0} ${mStyles.mCard0}`,
  `${cardStyles.card1} ${mStyles.mCard1}`,
  `${cardStyles.card2} ${mStyles.mCard2}`,
  `${cardStyles.card3} ${mStyles.mCard3}`,
  `${cardStyles.card4} ${mStyles.mCard4}`,
];

export function LifestyleCardStage({ cards }: { readonly cards: readonly LifestyleCardItem[] }) {
  return (
    <div className="relative z-20 w-full">
      <div className={`${cardStyles.v2Stage} ${mStyles.mV2Stage}`}>
        {cards.map((card, idx) => (
          <LifestyleSlideCard
            key={card.id}
            card={card}
            priority={idx === 0}
            animClass={CARD_CLASSES[idx] ?? ""}
          />
        ))}
      </div>
    </div>
  );
}
