import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SectionRendererProps } from "@/types";
import { APPLICATIONS_DEFAULT_CONFIG, type ApplicationsConfig } from "../../schema";
import { getGridBorderClasses } from "./components/grid-borders";
import { ServiceCard } from "./components/service-card";
import { BORDERED_SERVICE_DATA } from "./data";
import btnStyles from "./styles/arrow-btn.module.css";
import styles from "./styles/help-shell.module.css";

export function BorderedServiceGridApplications({ config, theme, resolvedTokens }: SectionRendererProps<ApplicationsConfig>) {
  const cfg = { ...APPLICATIONS_DEFAULT_CONFIG, ...config };
  const title = BORDERED_SERVICE_DATA.title || cfg.title;
  const services = BORDERED_SERVICE_DATA.services;
  const cssVars = {
    "--ns-bg": resolvedTokens.bg, "--ns-fg": resolvedTokens.fg,
    "--ns-muted": resolvedTokens.mutedFg, "--ns-border": resolvedTokens.border,
    "--ns-accent": resolvedTokens.accentBg, "--ns-accent-fg": resolvedTokens.accentFg,
    "--ns-font-display": theme.fontDisplay, "--ns-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <section id="services" className={styles.section} style={cssVars}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.desc}>{BORDERED_SERVICE_DATA.description}</p>
        </div>
        <div className={styles.grid}>
          {services.map((service, index) => (
            <ServiceCard key={service.num} service={service} borderClass={getGridBorderClasses(index, services.length)} />
          ))}
        </div>
        <div className={styles.ctaWrap}>
          <Link href={BORDERED_SERVICE_DATA.ctaHref} className={btnStyles.btn}>
            <span className={btnStyles.inner}>
              <span className={btnStyles.textAnim}>
                <span className={btnStyles.arrowLeft} aria-hidden><ArrowRight className={btnStyles.icon} /></span>
                {BORDERED_SERVICE_DATA.ctaLabel}
              </span>
              <span className={btnStyles.arrowRight} aria-hidden><ArrowRight className={btnStyles.icon} /></span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

