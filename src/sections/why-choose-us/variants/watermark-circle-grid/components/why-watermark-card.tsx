// Single responsibility: Benefit card with bottom-right circular Lucide watermark.
import { Award, Handshake, Scale, ShieldAlert, Sliders, Zap } from "lucide-react";
import type { WatermarkCardItem, WatermarkIconKey } from "../constants/why-data";
import styles from "../styles/why-card.module.css";

const ICON_MAP: Record<WatermarkIconKey, typeof Scale> = {
  scale: Scale,
  zap: Zap,
  shield: ShieldAlert,
  award: Award,
  sliders: Sliders,
  handshake: Handshake,
};

interface WhyWatermarkCardProps {
  card: WatermarkCardItem;
}

export function WhyWatermarkCard({ card }: Readonly<WhyWatermarkCardProps>) {
  const Icon = ICON_MAP[card.icon];

  return (
    <article className={styles.card}>
      <div className={styles.copy}>
        <h3 className={styles.title}>{card.title}</h3>
        <p className={styles.desc}>{card.description}</p>
      </div>
      <div className={styles.watermarkWrap} aria-hidden="true">
        <div className={styles.watermarkCircle}>
          <Icon className={styles.watermarkIcon} strokeWidth={1.6} />
        </div>
      </div>
    </article>
  );
}
