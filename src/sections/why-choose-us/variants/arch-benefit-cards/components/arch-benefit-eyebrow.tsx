// Single responsibility: Centered flanking-line SectionEyebrow for ArchBenefitCardsWhyChooseUs.
import styles from "../styles/arch-cards-shell.module.css";

interface Props {
  text: string;
}

export function ArchBenefitEyebrow({ text }: Readonly<Props>) {
  return (
    <div className={styles.eyebrow}>
      <span className={styles.eyebrowLine} aria-hidden="true" />
      <span className={styles.eyebrowText}>{text}</span>
      <span className={styles.eyebrowLine} aria-hidden="true" />
    </div>
  );
}
