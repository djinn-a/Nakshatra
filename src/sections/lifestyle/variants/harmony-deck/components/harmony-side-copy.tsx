// Single responsibility: Renders the alternating left/right editorial chapter copy rail.

import type { CopySide, HarmonyCardItem } from "../constants/harmony-deck.types";
import { getSideCopyStyle } from "../hooks/harmony-motion";
import cardStyles from "../styles/harmony-cards.module.css";

interface HarmonySideCopyProps {
  readonly side: CopySide;
  readonly cards: readonly HarmonyCardItem[];
  readonly floatIndex: number;
}

export function HarmonySideCopy({ side, cards, floatIndex }: HarmonySideCopyProps) {
  const alignCls = side === "right" ? "items-end text-right" : "items-start text-left";

  return (
    <div className={cardStyles.copySlot}>
      {cards.map((card, index) => {
        if (card.side !== side) return null;
        return (
          <div
            key={card.id}
            data-hd-copy={index}
            style={getSideCopyStyle(index, floatIndex)}
            className={`${cardStyles.copyCard} flex w-full flex-col justify-start gap-3.5 ${alignCls}`}
          >
            <h3 className="self-stretch font-(family-name:--font-playfair) text-2xl font-semibold leading-8 text-(--hd-title) transition-colors duration-300">
              {card.title}
            </h3>
            <p className="self-stretch font-(family-name:--font-dm-sans) text-base font-normal leading-7 text-(--hd-copy) transition-colors duration-300 [text-wrap:balance] lg:text-[17px] xl:text-lg">
              {card.copy}
            </p>
          </div>
        );
      })}
    </div>
  );
}
