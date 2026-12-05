"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { GRADIENT_NAV_DATA as D } from "../data";
import { ArrowCta } from "./arrow-cta";
import styles from "../styles/mobile-drawer.module.css";

interface MobileDrawerProps {
  open: boolean;
  ctaLabel: string;
  ctaHref: string;
  onClose: () => void;
}

export function MobileDrawer({ open, ctaLabel, ctaHref, onClose }: MobileDrawerProps) {
  const [accOpen, setAccOpen] = useState(false);

  return (
    <div className={styles.drawerWrap}>
      <div id="ns-gradient-mobile-nav" className={`${styles.drawer} ${open ? styles.drawerOpen : ""}`}>
        <div className={styles.drawerInner}>
          <div className={styles.rowBorder}>
            <button type="button" className={styles.accBtn} aria-expanded={accOpen} onClick={() => setAccOpen((v) => !v)}>
              <span>{D.dropdownLabel}</span>
              <ChevronDown aria-hidden className={`${styles.chev} ${accOpen ? styles.chevOpen : ""}`} />
            </button>
            <div className={`${styles.accBody} ${accOpen ? styles.accBodyOpen : ""}`}>
              <ul className={styles.subList}>
                {D.solutions.map((s) => (<li key={s.id}><Link href={s.href} onClick={onClose} className={styles.subLink}>{s.title}</Link></li>))}
                <li><Link href={D.exploreAllHref} onClick={onClose} className={styles.exploreMobile}>{D.exploreAllLabel} <ArrowRight aria-hidden className={styles.chev} /></Link></li>
              </ul>
            </div>
          </div>
          <ul className={styles.linkList}>
            {D.navLinks.map((link) => (<li key={link.id} className={styles.rowBorder}><Link href={link.href} onClick={onClose} className={styles.mobileLink}>{link.label}</Link></li>))}
          </ul>
          <div className={styles.ctaWrap}><ArrowCta label={ctaLabel} href={ctaHref} onClick={onClose} /></div>
        </div>
      </div>
    </div>
  );
}
