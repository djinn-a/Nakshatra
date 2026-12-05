// Single responsibility: Theme-adaptive flanking-line SectionEyebrow for CollageNumberedGridApplications.
import styles from "../styles/collage-shell.module.css";

interface Props {
  text: string;
}

export function CollageEyebrow({ text }: Readonly<Props>) {
  return (
    <div className={styles.eyebrow}>
      <span className={styles.eyebrowLine} aria-hidden="true" />
      <span className={styles.eyebrowText}>{text}</span>
      <span className={styles.eyebrowLine} aria-hidden="true" />
    </div>
  );
}
