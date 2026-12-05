// Single responsibility: Viewport-pinned fixed curtain image and adaptive directional scrim.
import styles from "../styles/curtain-window.module.css";

interface Props {
  src: string;
  alt: string;
}

export function CurtainBackdrop({ src, alt }: Props) {
  return (
    <div className={styles.fixedBgCanvas}>
      <img src={src} alt={alt} loading="lazy" decoding="async" className={styles.bgImage} />
      <div aria-hidden="true" className={styles.bgScrim} />
    </div>
  );
}
