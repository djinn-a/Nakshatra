// Single responsibility: Centered Contact Hero eyebrow, H1 heading, and description copy.
import styles from "../styles/contact-wave-hero.module.css";

interface ContactHeroCopyProps {
  eyebrow: string;
  heading: string;
  description: string;
}

export function ContactHeroCopy({
  eyebrow,
  heading,
  description,
}: Readonly<ContactHeroCopyProps>) {
  return (
    <div className={styles.copy}>
      <div className={styles.eyebrow}>
        <span className={styles.eyebrowLine} aria-hidden="true" />
        <span className={styles.eyebrowText}>{eyebrow}</span>
        <span className={styles.eyebrowLine} aria-hidden="true" />
      </div>
      <h1 className={styles.heading}>{heading}</h1>
      <p className={styles.description}>{description}</p>
    </div>
  );
}

