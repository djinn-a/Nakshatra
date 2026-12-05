import styles from "../styles/header-grid.module.css";

interface SectionEyebrowProps {
  text: string;
}

export function SectionEyebrow({ text }: Readonly<SectionEyebrowProps>) {
  return (
    <div className={styles.eyebrow}>
      <span className={styles.eyebrowLine} aria-hidden="true" />
      <span className={styles.eyebrowText}>{text}</span>
      <span className={styles.eyebrowLine} aria-hidden="true" />
    </div>
  );
}
