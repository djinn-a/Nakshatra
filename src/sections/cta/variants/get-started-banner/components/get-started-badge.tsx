// Single responsibility: Glassmorphism floating pill badge for Get Started Banner.
import type { CtaBadgeItem } from "../../../schema";
import styles from "../styles/get-started-floats.module.css";
import { GetStartedBadgeIcon } from "./get-started-badge-icon";

interface GetStartedBadgeProps {
  badge: CtaBadgeItem;
}

export function GetStartedBadge({ badge }: Readonly<GetStartedBadgeProps>) {
  return (
    <div className={styles.badge}>
      <GetStartedBadgeIcon iconType={badge.iconType} />
      <span className={styles.badgeText}>{badge.label}</span>
    </div>
  );
}
