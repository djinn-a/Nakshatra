// Single responsibility: Centered eyebrow with flanking divider lines for Applications.
import styles from "../styles/applications.module.css";

interface Props {
  text: string;
}

export function ApplicationsEyebrow({ text }: Readonly<Props>) {
  return (
    <div className={styles.eyebrow}>
      <span className={styles.eyebrowLine} aria-hidden="true" />
      <span className={styles.eyebrowText}>{text}</span>
      <span className={styles.eyebrowLine} aria-hidden="true" />
    </div>
  );
}
