import styles from "../styles/footer-blocks.module.css";

export function FooterCopyright({ copyrightText }: { copyrightText: string }) {
  return (
    <div className={styles.copyright}>
      <p className={styles.copyrightText}>{copyrightText}</p>
    </div>
  );
}
