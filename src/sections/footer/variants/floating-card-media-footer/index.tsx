import type { CSSProperties } from "react";
import Link from "next/link";
import type { SectionRendererProps } from "@/types";
import { FOOTER_DEFAULT_CONFIG, type FooterConfig } from "../../schema";
import { FooterMediaFeature } from "./components/footer-media-feature";
import { FooterNewsletter } from "./components/footer-newsletter";
import { FLOATING_FOOTER_DATA as D } from "./data";
import styles from "./styles/footer-shell.module.css";

export function FloatingCardMediaFooter({ config, theme, resolvedTokens }: SectionRendererProps<FooterConfig>) {
  const cfg = { ...FOOTER_DEFAULT_CONFIG, ...config };
  const brandName = cfg.brandName || D.brandName;
  const copyright = cfg.copyrightText || D.copyright;
  const cssVars = {
    "--ns-bg": resolvedTokens.bg, "--ns-fg": resolvedTokens.fg, "--ns-muted": resolvedTokens.mutedFg,
    "--ns-card": resolvedTokens.cardBg, "--ns-border": resolvedTokens.border, "--ns-accent": resolvedTokens.accentBg,
    "--ns-accent-fg": resolvedTokens.accentFg, "--ns-font-display": theme.fontDisplay, "--ns-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <footer id="footer" className={styles.footer} style={cssVars}>
      <img src={D.backdropSrc} alt="" aria-hidden className={styles.backdrop} />
      <div className={styles.backdropScrim} aria-hidden />
      <div className={styles.card}>
        <div className={styles.topGrid}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.brandRow}><img src={D.logoSrc} alt={brandName} className={styles.logoImg} /><span>{brandName}</span></Link>
            <p className={styles.tagline}>{D.tagline}</p>
            <address className={styles.address}>
              <a href={`mailto:${D.email}`} className={styles.navLink}>{D.email}</a>
              <a href={`tel:${D.phone.replace(/[^+\d]/g, "")}`} className={styles.navLink}>{D.phone}</a>
            </address>
            <Link href={D.ctaHref} className={styles.contactCta}>{D.ctaLabel}</Link>
          </div>
          <nav aria-label="Footer" className={styles.navGrid}>
            {D.navColumns.map((col) => (
              <div key={col.id}><h2 className={styles.colHeading}>{col.title}</h2><ul className={styles.linkList}>{col.links.map((l) => (<li key={l.id}><Link href={l.href} className={styles.navLink}>{l.label}</Link></li>))}</ul></div>
            ))}
          </nav>
        </div>
        <div className={styles.bottomRow}>
          <ul className={styles.socialList} aria-label="Social media">{D.socials.map((s) => (<li key={s.id}><a href={s.href} aria-label={s.label} className={styles.socialBtn}><img src={s.iconSrc} alt="" className={styles.socialImg} /></a></li>))}</ul>
          <FooterNewsletter />
        </div>
      </div>
      <FooterMediaFeature copyright={copyright} />
    </footer>
  );
}
