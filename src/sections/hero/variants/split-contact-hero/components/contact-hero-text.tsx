// Single responsibility: Left 42% text stack (eyebrow, H1, subtitle) for Split Contact Hero.
import styles from "../styles/split-contact-hero.module.css";

interface ContactHeroTextProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function ContactHeroText({
  eyebrow,
  title,
  description,
}: Readonly<ContactHeroTextProps>) {
  return (
    <div className={styles.textCol}>
      <div className={styles.textStack}>
        {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
        <h1 className={styles.title}>{title}</h1>
        {description ? <div className={styles.description}>{description}</div> : null}
      </div>
    </div>
  );
}
