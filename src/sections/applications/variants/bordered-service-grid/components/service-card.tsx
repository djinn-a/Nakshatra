import { ArrowRight } from "lucide-react";
import type { HelpServiceItem } from "../data";
import styles from "../styles/help-card.module.css";

interface ServiceCardProps {
  service: HelpServiceItem;
  borderClass: string;
}

export function ServiceCard({ service, borderClass }: ServiceCardProps) {
  return (
    <div className={`${styles.card} ${borderClass}`}>
      <div className={styles.topRow}>
        <div className={styles.iconWrap}>
          <img src={service.iconPath} alt="" width={32} height={32} className={styles.iconImg} />
        </div>
        <div className={styles.numWrap}>
          <span className={styles.numText}>{service.num}</span>
        </div>
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{service.title}</h3>
        <p className={styles.desc}>{service.desc}</p>
      </div>

      <div className={styles.mobileArrow} aria-hidden>
        <ArrowRight className={styles.arrowIcon} />
      </div>
    </div>
  );
}
