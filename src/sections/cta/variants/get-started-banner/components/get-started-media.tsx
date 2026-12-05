// Single responsibility: Right mockup stage with 3 slotted floating badges & feature card.
import type { CtaBadgeItem, CtaFeatureCard } from "../../../schema";
import styles from "../styles/get-started-media.module.css";
import { GetStartedBadge } from "./get-started-badge";
import { GetStartedCard } from "./get-started-card";

interface GetStartedMediaProps {
  mockupImageSrc: string;
  badges: readonly CtaBadgeItem[];
  card: CtaFeatureCard;
}

const BADGE_SLOTS = [styles.slot0, styles.slot1, styles.slot2] as const;

export function GetStartedMedia({ mockupImageSrc, badges, card }: Readonly<GetStartedMediaProps>) {
  return (
    <div className={styles.media}>
      <div className={styles.mockupWrap}>
        <div className={styles.mockupDesktop}>
          <img src={mockupImageSrc} alt="Mobile application showcase" width={360} height={639} className={styles.mockupImg} />
        </div>
        <div className={styles.mockupMobile}>
          <img src={mockupImageSrc} alt="Mobile application showcase" width={283} height={503} className={styles.mockupImg} />
        </div>
      </div>

      {badges.slice(0, BADGE_SLOTS.length).map((badge, idx) => (
        <div key={badge.id} className={BADGE_SLOTS[idx]}>
          <GetStartedBadge badge={badge} />
        </div>
      ))}

      <div className={styles.cardSlot}>
        <GetStartedCard card={card} />
      </div>
    </div>
  );
}
