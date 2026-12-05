// Single responsibility: Right media column composing smartphone mockup, 3 floating badges, and floating card.
import type { CtaBadgeItem, CtaCardData } from "../../../schema";
import floatStyles from "../styles/banner-floats.module.css";
import mediaStyles from "../styles/banner-media.module.css";
import { GetStartedBadge } from "./get-started-badge";
import { GetStartedCard } from "./get-started-card";
import { GetStartedMockup } from "./get-started-mockup";

const SLOT_CLASSES = [floatStyles.slot0, floatStyles.slot1, floatStyles.slot2] as const;

export interface GetStartedMediaProps {
  readonly mockupImageSrc: string;
  readonly badges: readonly CtaBadgeItem[];
  readonly card: CtaCardData;
}

export function GetStartedMedia({ mockupImageSrc, badges, card }: GetStartedMediaProps) {
  return (
    <div className={mediaStyles.mediaCol}>
      <GetStartedMockup imageSrc={mockupImageSrc} />
      {badges.slice(0, SLOT_CLASSES.length).map((badge, idx) => (
        <div key={badge.id} className={`${floatStyles.slotBase} ${SLOT_CLASSES[idx]}`}>
          <GetStartedBadge badge={badge} />
        </div>
      ))}
      <div className={floatStyles.cardSlot}>
        <GetStartedCard card={card} />
      </div>
    </div>
  );
}
