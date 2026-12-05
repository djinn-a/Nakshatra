// Single responsibility: Individual process step card with 64x64 circular Lucide icon badge.
import { RefreshCw, SearchCheck, ShieldCheck } from "lucide-react";
import type { ConnectedStepItem, ProcessIconKey } from "../constants/process-data";
import styles from "../styles/process-step.module.css";

const ICON_MAP: Record<ProcessIconKey, typeof SearchCheck> = {
  assess: SearchCheck,
  strengthen: ShieldCheck,
  operate: RefreshCw,
};

interface ProcessStepCardProps {
  step: ConnectedStepItem;
}

export function ProcessStepCard({ step }: Readonly<ProcessStepCardProps>) {
  const Icon = ICON_MAP[step.icon];

  return (
    <div className={styles.card}>
      <div className={styles.iconWrap} aria-hidden="true">
        <Icon className={styles.icon} size={28} strokeWidth={1.8} />
      </div>
      <div className={styles.copy}>
        <h4 className={styles.title}>{step.title}</h4>
        <p className={styles.desc}>{step.description}</p>
      </div>
    </div>
  );
}
