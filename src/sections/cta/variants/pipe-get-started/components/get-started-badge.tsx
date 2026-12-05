// Single responsibility: Glassmorphic floating pill badge with domain icon for Pipe Get Started.
import { Droplets, Factory, Sprout } from "lucide-react";
import type { CtaBadgeItem } from "../../../schema";
import styles from "../styles/banner-floats.module.css";

export interface GetStartedBadgeProps {
  readonly badge: CtaBadgeItem;
}

export function GetStartedBadge({ badge }: GetStartedBadgeProps) {
  const isPlant = badge.iconType === "selection" || badge.iconType === "irrigation";
  const isFactory = badge.iconType === "bulk" || badge.iconType === "industrial";

  return (
    <div className={styles.badge}>
      {isPlant ? (
        <Sprout className={styles.badgeIcon} aria-hidden="true" />
      ) : isFactory ? (
        <Factory className={styles.badgeIcon} aria-hidden="true" />
      ) : (
        <Droplets className={styles.badgeIcon} aria-hidden="true" />
      )}
      <span className={styles.badgeLabel}>{badge.label}</span>
    </div>
  );
}
