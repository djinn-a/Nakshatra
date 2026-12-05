// Single responsibility: Credentials Banner Trusted-By variant shell.
import type { SectionRendererProps } from "@/types";
import type { TrustedByConfig } from "../../schema";
import { CertBadge } from "./components/cert-badge";
import { resolveCredentialsData } from "./constants/credentials-data";
import { resolveCredentialsThemeVars } from "./constants/credentials-theme";
import styles from "./styles/banner-shell.module.css";

export function CredentialsBannerTrustedBy({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<TrustedByConfig>>) {
  const data = resolveCredentialsData(config);
  const themeVars = resolveCredentialsThemeVars(theme, resolvedTokens);

  return (
    <section id="credentials-banner" aria-label={data.title} style={themeVars} className={styles.section}>
      <div className={styles.outer}>
        <div className={styles.banner}>
          <div className={styles.bgLayer} aria-hidden="true">
            <img src={data.backgroundSrc} alt={data.backgroundAlt} className={styles.bgImg} />
          </div>
          <div className={styles.content}>
            <div className={styles.header}>
              <p className={styles.eyebrow}>{data.eyebrow}</p>
              <h2 className={styles.title}>{data.title}</h2>
              <p className={styles.subtitle}>{data.subtitle}</p>
            </div>
            <div className={styles.certBlock}>
              <h3 className={styles.certHeading}>{data.certificationHeading}</h3>
              <div className={styles.certGrid}>
                {data.certifications.map((item) => (
                  <CertBadge key={item.id} item={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
