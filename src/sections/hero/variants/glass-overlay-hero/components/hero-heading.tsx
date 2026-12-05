import styles from "../styles/hero-shell.module.css";

interface HeroHeadingProps {
  eyebrow: string;
  titleDesktop: string;
}

export function HeroHeading({ eyebrow, titleDesktop }: HeroHeadingProps) {
  const parts = titleDesktop.split(". ");

  return (
    <div className={styles.headingWrap}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h1 className={styles.displayTitle}>
        {parts.map((part, index) => (
          <span key={`${index}-${part}`} className={styles.titleLine}>
            {part}
            {index < parts.length - 1 ? "." : ""}
            {index < parts.length - 1 ? <br /> : null}
          </span>
        ))}
      </h1>
    </div>
  );
}
