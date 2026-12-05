"use client";

import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import styles from "../styles/nav-shell.module.css";

interface TopBarProps {
  alertLabel: string;
  alertHref?: string;
  actionLabel: string;
  onActionClick?: () => void;
}

export function TopBar({ alertLabel, alertHref, actionLabel, onActionClick }: TopBarProps) {
  const alertNode = (
    <>
      <AlertTriangle aria-hidden className={styles.topBarIcon} />
      <span>{alertLabel}</span>
    </>
  );

  return (
    <div className={styles.topBar}>
      <div className={styles.topBarInner}>
        {alertHref ? (
          <Link href={alertHref} className={styles.topBarLink}>
            {alertNode}
          </Link>
        ) : (
          <span className={styles.topBarLink}>{alertNode}</span>
        )}
        <span aria-hidden className={styles.topBarDivider}>|</span>
        <button type="button" onClick={onActionClick} className={styles.topBarBtn}>
          {actionLabel}
        </button>
      </div>
    </div>
  );
}
