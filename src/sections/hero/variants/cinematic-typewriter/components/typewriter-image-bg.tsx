// Single responsibility: Full-bleed Ken Burns image backdrop with theme-adaptive top and bottom cinematic scrims.
import styles from "../styles/typewriter-shell.module.css";

interface TypewriterImageBgProps {
  readonly imageUrl: string;
  readonly imageAlt: string;
}

export function TypewriterImageBg({ imageUrl, imageAlt }: TypewriterImageBgProps) {
  return (
    <div className={styles.bgLayer}>
      <img
        src={imageUrl}
        alt={imageAlt}
        loading="eager"
        decoding="async"
        fetchPriority="high"
        className={styles.bgImage}
      />
      <div aria-hidden="true" className={styles.topScrim} />
      <div aria-hidden="true" className={styles.bottomScrim} />
    </div>
  );
}
