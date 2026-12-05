// Single responsibility: Standalone Contact Form section with masked backdrop, fades & elevated card.
import type { SectionRendererProps } from "@/types";
import type { ContactConfig } from "../../schema";
import { StandaloneFormBody } from "./components/standalone-form-body";
import { resolveStandaloneFormData } from "./constants/standalone-form-data";
import { resolveStandaloneFormThemeVars } from "./constants/standalone-form-theme";
import styles from "./styles/standalone-form.module.css";

export function StandaloneFormContact({
  config,
  theme,
  surface,
}: Readonly<SectionRendererProps<ContactConfig>>) {
  const data = resolveStandaloneFormData(config);
  const themeVars = resolveStandaloneFormThemeVars(theme, surface);

  return (
    <section
      id="contact"
      aria-label={data.heading}
      style={themeVars}
      className={styles.section}
    >
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.bgDesktop}>
          <img src={data.desktopBgSrc} alt="" className={styles.imgDesktop} />
        </div>
        <div className={styles.bgMobile}>
          <img src={data.mobileBgSrc} alt="" className={styles.imgMobile} />
        </div>
        <div className={styles.fadeTop} />
        <div className={styles.fadeBottom} />
      </div>
      <div className={styles.container}>
        <div className={styles.card}>
          <StandaloneFormBody
            heading={data.heading}
            submitButtonText={data.submitButtonText}
            ctaIconSrc={data.ctaIconSrc}
            captchaIconSrc={data.captchaIconSrc}
          />
        </div>
      </div>
    </section>
  );
}

