// Single responsibility: Centered eyebrow with 25px flanking lines for TechnicalSpecs.
import styles from "../styles/tech-specs.module.css";

interface Props {
  text: string;
}

export function TechSpecsEyebrow({ text }: Readonly<Props>) {
  return (
    <div className={styles.eyebrow}>
      <span className={styles.eyebrowLine} aria-hidden="true" />
      <span className={styles.eyebrowText}>{text}</span>
      <span className={styles.eyebrowLine} aria-hidden="true" />
    </div>
  );
}
