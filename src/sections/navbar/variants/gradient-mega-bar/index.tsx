"use client";

import { useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import type { SectionRendererProps } from "@/types";
import { NAVBAR_DEFAULT_CONFIG, type NavbarConfig } from "../../schema";
import { ArrowCta } from "./components/arrow-cta";
import { MegaMenu } from "./components/mega-menu";
import { MobileDrawer } from "./components/mobile-drawer";
import { TopBar } from "./components/top-bar";
import { GRADIENT_NAV_DATA as D } from "./data";
import styles from "./styles/nav-shell.module.css";

export function GradientMegaBarNavbar({ config, theme, resolvedTokens }: SectionRendererProps<NavbarConfig>) {
  const cfg = { ...NAVBAR_DEFAULT_CONFIG, ...config };
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ctaLabel = cfg.cta?.label || D.ctaLabel;
  const ctaHref = cfg.cta?.href || D.ctaHref;
  const cssVars = {
    "--ns-accent": resolvedTokens.accentBg, "--ns-accent-fg": resolvedTokens.accentFg,
    "--ns-font-display": theme.fontDisplay, "--ns-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <div className={styles.root} style={cssVars}>
      <TopBar alertLabel={D.alertLabel} alertHref={D.alertHref} actionLabel={D.actionLabel} />
      <nav className={styles.nav} aria-label="Main">
        <div className={styles.mobileBar}>
          <Link href="/" className={styles.brandLink}><img src={D.logoSrc} alt={D.logoAlt} className={styles.logoMobile} /><span>{D.brandName}</span></Link>
          <button type="button" className={styles.menuToggle} aria-label="Toggle navigation menu" aria-expanded={mobileOpen} aria-controls="ns-gradient-mobile-nav" onClick={() => setMobileOpen((v) => !v)}>{mobileOpen ? <X size={26} /> : <Menu size={26} />}</button>
        </div>
        <div className={styles.desktopBar}><div className={styles.desktopRow}><div className={styles.leftGroup}>
          <Link href="/" className={styles.brandLink}><img src={D.logoSrc} alt={D.logoAlt} className={styles.logoDesktop} /><span>{D.brandName}</span></Link>
          <ul className={styles.navList}>
            <li onMouseEnter={() => { if (timer.current) clearTimeout(timer.current); setMenuOpen(true); }} onMouseLeave={() => { timer.current = setTimeout(() => setMenuOpen(false), 150); }} onKeyDown={(e) => { if (e.key === "Escape") setMenuOpen(false); }}>
              <button type="button" className={styles.navTrigger} aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)}>{D.dropdownLabel} <ChevronDown aria-hidden className={`${styles.chev} ${menuOpen ? styles.chevOpen : ""}`} /></button>
              <div className={`${styles.megaWrap} ${menuOpen ? styles.megaWrapOpen : ""}`}><MegaMenu panelTitle={D.panelTitle} panelDescription={D.panelDescription} exploreAllLabel={D.exploreAllLabel} exploreAllHref={D.exploreAllHref} items={D.solutions} onNavigate={() => setMenuOpen(false)} /></div>
            </li>
            {D.navLinks.map((l) => (<li key={l.id}><Link href={l.href} className={styles.navTrigger}>{l.label}</Link></li>))}
          </ul>
        </div><ArrowCta label={ctaLabel} href={ctaHref} /></div></div>
        <MobileDrawer open={mobileOpen} ctaLabel={ctaLabel} ctaHref={ctaHref} onClose={() => setMobileOpen(false)} />
      </nav>
    </div>
  );
}
