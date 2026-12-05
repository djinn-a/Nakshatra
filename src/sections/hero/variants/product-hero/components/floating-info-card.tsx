// Single responsibility: Floating trust cards (Help Chat & Client Served avatars) for Product Hero.
import styles from "../styles/floating-card.module.css";

type FloatingInfoCardProps =
  | { variant: "help-chat"; name: string; message: string; avatarSrc: string }
  | { variant: "client-served"; count: string; label: string; avatars: readonly string[] };

export function FloatingInfoCard(props: Readonly<FloatingInfoCardProps>) {
  if (props.variant === "help-chat") {
    return (
      <div className={styles.card}>
        <img src={props.avatarSrc} alt={props.name} width={48} height={48} className={styles.avatar} />
        <div className={styles.textCol}>
          <span className={styles.name}>{props.name}</span>
          <span className={styles.sub}>{props.message}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <div className={styles.avatars}>
        {props.avatars.map((src, idx) => (
          <img
            key={`${src}-${idx}`}
            src={src}
            alt=""
            width={48}
            height={48}
            className={`${styles.avatar} ${styles.avatarStacked} ${idx > 0 ? styles.avatarOverlap : ""}`.trim()}
          />
        ))}
      </div>
      <div className={styles.textCol}>
        <span className={styles.name}>{props.count}</span>
        <span className={styles.sub}>{props.label}</span>
      </div>
    </div>
  );
}
