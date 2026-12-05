// Single responsibility: Renders the 655px center 3D stacked image reel with object-cover frames.

import Image from "next/image";
import type { HarmonyCardItem } from "../constants/harmony-deck.types";
import { getReelCardStyle } from "../hooks/harmony-motion";
import cardStyles from "../styles/harmony-cards.module.css";

interface HarmonyImageReelProps {
  readonly cards: readonly HarmonyCardItem[];
  readonly floatIndex: number;
}

export function HarmonyImageReel({ cards, floatIndex }: HarmonyImageReelProps) {
  return (
    <div className={cardStyles.reelWindow}>
      {cards.map((card, index) => {
        const { cardStyle, imageStyle } = getReelCardStyle(index, floatIndex, false);
        return (
          <div key={card.id} data-hd-card={index} style={cardStyle} className={cardStyles.reelCard}>
            <div style={imageStyle} className={cardStyles.reelImageInner}>
              <Image
                src={card.image}
                alt={card.alt}
                fill
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                sizes="(max-width: 1024px) 100vw, 655px"
                className="object-cover"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
