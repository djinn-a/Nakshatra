// Single responsibility: Eyebrow with 25px flanking divider lines for SplitCardAccordionFaq.
import styles from "../styles/split-faq.module.css";

interface Props {
  text: string;
}

export function SplitFaqEyebrow({ text }: Readonly<Props>) {
  return (
    <div className={styles.eyebrow}>
      <span className={styles.eyebrowLine} aria-hidden="true" />
      <span className={styles.eyebrowText}>{text}</span>
      <span className={styles.eyebrowLine} aria-hidden="true" />
    </div>
  );
}
