import Link from "next/link";
import styles from "../styles/cta-card.module.css";

interface ExpertGlassCardProps {
  expertName: string;
  portraitSrc: string;
  ctaLabel: string;
  ctaHref: string;
}

export function ExpertGlassCard({ expertName, portraitSrc, ctaLabel, ctaHref }: ExpertGlassCardProps) {
  return (
    <div className={styles.wrap}>
      <div className={styles.card}>
        <div className={styles.profileRow}>
          <div className={styles.avatarBox}>
            <img src={portraitSrc} alt={expertName} className={styles.avatar} />
          </div>
          <p className={styles.expertName}>{expertName}</p>
        </div>
        <Link href={ctaHref} className={styles.ctaBtn}>
          {ctaLabel}
        </Link>
      </div>
    </div>
  );
}
