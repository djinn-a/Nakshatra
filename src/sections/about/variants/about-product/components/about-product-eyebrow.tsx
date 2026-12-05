// Single responsibility: Centered eyebrow with 25px flanking divider lines for AboutProduct.
import styles from "../styles/about-product.module.css";

interface Props {
  text: string;
}

export function AboutProductEyebrow({ text }: Readonly<Props>) {
  return (
    <div className={styles.eyebrow}>
      <span className={styles.eyebrowLine} aria-hidden="true" />
      <span className={styles.eyebrowText}>{text}</span>
      <span className={styles.eyebrowLine} aria-hidden="true" />
    </div>
  );
}
