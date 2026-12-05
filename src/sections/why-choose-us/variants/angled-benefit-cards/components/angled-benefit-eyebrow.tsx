// Single responsibility: Centered eyebrow with flanking divider lines for AngledBenefitCards.
import styles from "../styles/angled-cards.module.css";

interface Props {
  text: string;
}

export function AngledBenefitEyebrow({ text }: Readonly<Props>) {
  return (
    <div className={styles.eyebrow}>
      <span className={styles.eyebrowLine} aria-hidden="true" />
      <span className={styles.eyebrowText}>{text}</span>
      <span className={styles.eyebrowLine} aria-hidden="true" />
    </div>
  );
}
