import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { HeroOverlayCta } from "../data";
import btnStyles from "../styles/arrow-btn.module.css";
import styles from "../styles/hero-overlay.module.css";

interface HeroOverlayCardProps {
  cardEyebrow: string;
  cardTitle: string;
  cardBody: string;
  primaryCta: HeroOverlayCta;
  secondaryCta: HeroOverlayCta;
}

function OverlayCta({ cta }: { cta: HeroOverlayCta }) {
  const toneClass = cta.variant === "secondary" ? btnStyles.secondary : btnStyles.primary;
  return (
    <Link href={cta.href} className={`${btnStyles.btn} ${toneClass} ${styles.ctaBtn}`}>
      <span className={btnStyles.inner}>
        <span className={btnStyles.textAnim}>
          <span className={btnStyles.arrowLeft} aria-hidden><ArrowRight className={btnStyles.icon} /></span>
          {cta.label}
        </span>
        <span className={btnStyles.arrowRight} aria-hidden><ArrowRight className={btnStyles.icon} /></span>
      </span>
    </Link>
  );
}

export function HeroOverlayCard(props: HeroOverlayCardProps) {
  return (
    <div className={styles.overlayCard}>
      <p className={styles.cardEyebrow}>{props.cardEyebrow}</p>
      <h2 className={styles.cardTitle}>{props.cardTitle}</h2>
      <p className={styles.cardBody}>{props.cardBody}</p>
      <div className={styles.ctaRow}>
        <OverlayCta cta={props.primaryCta} />
        <OverlayCta cta={props.secondaryCta} />
      </div>
    </div>
  );
}
