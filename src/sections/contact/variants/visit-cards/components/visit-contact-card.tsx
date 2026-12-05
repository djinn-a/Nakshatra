// Single responsibility: Direct contact card with corner watermark, Lucide icon & link states.
import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { VISIT_CARD_DECOR_SRC, type VisitCardIconKey, type VisitCardItem } from "../constants/visit-cards-data";
import styles from "../styles/visit-cards.module.css";

const CARD_ICONS: Record<VisitCardIconKey, LucideIcon> = {
  "map-pin": MapPin,
  mail: Mail,
  phone: Phone,
};

interface VisitContactCardProps {
  card: VisitCardItem;
}

export function VisitContactCard({ card }: Readonly<VisitContactCardProps>) {
  const Icon = CARD_ICONS[card.icon];
  const content = (
    <>
      <Icon className={styles.icon} aria-hidden="true" />
      <span className={styles.channelText}>{card.text}</span>
    </>
  );

  return (
    <article className={styles.card}>
      <div className={styles.decor} aria-hidden="true">
        <img src={VISIT_CARD_DECOR_SRC} alt="" loading="lazy" className={styles.decorImg} />
      </div>
      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{card.title}</h3>
        {card.href ? (
          <a href={card.href} className={`${styles.channelRow} ${styles.channelLink}`}>
            {content}
          </a>
        ) : (
          <div className={styles.channelRow}>{content}</div>
        )}
      </div>
    </article>
  );
}

