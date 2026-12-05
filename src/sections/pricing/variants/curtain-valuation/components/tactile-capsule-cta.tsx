// Single responsibility: Two-layer 3D tactile capsule CTA link/button with beveled top face.
import styles from "../styles/curtain-cta.module.css";

interface Props {
  label: string;
  href?: string;
}

export function TactileCapsuleCta({ label, href }: Props) {
  const content = (
    <span className={styles.ctaFrame}>
      <span aria-hidden="true" className={styles.ctaBase} />
      <span className={styles.ctaTopFace}>
        <span className={styles.ctaLabel}>{label}</span>
      </span>
    </span>
  );

  if (href) {
    return (
      <a href={href} className={styles.ctaTrigger}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={styles.ctaTrigger}>
      {content}
    </button>
  );
}
