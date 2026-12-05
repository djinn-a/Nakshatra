import type { IndustryCardItem } from "../../../schema";
import styles from "../styles/industry-card.module.css";
import { IndustryIcon } from "./industry-icon";

interface IndustryCardProps {
  industry: IndustryCardItem;
}

export function IndustryCard({ industry }: Readonly<IndustryCardProps>) {
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <img
          src={industry.imageSrc}
          alt={industry.title}
          loading="eager"
          decoding="sync"
          draggable={false}
          className={styles.mediaImg}
        />
      </div>
      <div className={styles.body}>
        <div className={styles.iconWrap}>
          <IndustryIcon type={industry.iconType} className={styles.icon} />
        </div>
        <div className={styles.textGroup}>
          <h3 className={styles.title}>{industry.title}</h3>
          <p className={styles.desc}>{industry.description}</p>
        </div>
      </div>
    </article>
  );
}
