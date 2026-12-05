// Single responsibility: Renders a single mobile/tablet 3D stacked card with top photo and copy.

import Image from "next/image";
import type { HarmonyCardItem } from "../constants/harmony-deck.types";
import { getReelCardStyle } from "../hooks/harmony-motion";
import rowStyles from "../styles/harmony-mobile-row.module.css";

interface HarmonyMobileRowProps {
  readonly item: HarmonyCardItem;
  readonly index: number;
}

export function HarmonyMobileRow({ item, index }: HarmonyMobileRowProps) {
  const { cardStyle } = getReelCardStyle(index, 0, true);

  return (
    <article data-hd-card={index} style={cardStyle} className={rowStyles.mRow}>
      <div className={rowStyles.mPhotoFrame}>
        <Image
          src={item.image}
          alt={item.alt}
          fill
          loading={index === 0 ? "eager" : "lazy"}
          decoding="async"
          sizes="(max-width: 639px) 100vw, 640px"
          className="object-cover"
        />
      </div>
      <div className={rowStyles.mTextBlock}>
        <h3 className={rowStyles.mCardTitle}>{item.title}</h3>
        <p className={rowStyles.mCardCopy}>{item.copy}</p>
      </div>
    </article>
  );
}
