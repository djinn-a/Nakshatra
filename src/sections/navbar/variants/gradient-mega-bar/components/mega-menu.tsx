"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { MegaSolutionItem } from "../data";
import styles from "../styles/mega-menu.module.css";

interface MegaMenuProps {
  panelTitle: string;
  panelDescription: string;
  exploreAllLabel: string;
  exploreAllHref: string;
  items: MegaSolutionItem[];
  onNavigate?: () => void;
}

export function MegaMenu({
  panelTitle,
  panelDescription,
  exploreAllLabel,
  exploreAllHref,
  items,
  onNavigate,
}: MegaMenuProps) {
  return (
    <div className={styles.megaInner}>
      <div className={styles.leftPanel}>
        <p className={styles.panelTitle}>{panelTitle}</p>
        <p className={styles.panelDesc}>{panelDescription}</p>
        <Link href={exploreAllHref} onClick={onNavigate} className={styles.exploreLink}>
          {exploreAllLabel} <ArrowRight aria-hidden className={styles.arrowSm} />
        </Link>
      </div>
      <ul className={styles.rightGrid}>
        {items.map((item) => (
          <li key={item.id}>
            <Link href={item.href} onClick={onNavigate} className={styles.card}>
              <span className={styles.iconBox}>
                <img src={item.iconUrl} alt="" width={20} height={20} className={styles.iconImg} />
              </span>
              <span className={styles.cardTitle}>{item.title}</span>
              <span className={styles.cardDesc}>{item.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
