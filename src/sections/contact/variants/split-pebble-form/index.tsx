// Single responsibility: Split Pebble Contact section shell composing decorations, form & pebble card.
import type { SectionRendererProps } from "@/types";
import type { ContactConfig } from "../../schema";
import { PebbleDecorations } from "./components/pebble-decorations";
import { PebbleInfoCard } from "./components/pebble-info-card";
import { SplitFormBody } from "./components/split-form-body";
import { resolveSplitPebbleData } from "./constants/split-pebble-data";
import { isSplitPebbleDark, resolveSplitPebbleThemeVars } from "./constants/split-pebble-theme";
import styles from "./styles/split-pebble-layout.module.css";

export function SplitPebbleContact({
  config,
  theme,
  surface,
}: Readonly<SectionRendererProps<ContactConfig>>) {
  const data = resolveSplitPebbleData(config);
  const isDark = isSplitPebbleDark(theme, surface);
  const themeVars = resolveSplitPebbleThemeVars(theme, surface);

  return (
    <section id="contact" aria-label={data.heading} style={themeVars} className={styles.section}>
      <PebbleDecorations desktopBgSrc={data.desktopBgSrc} mobileBgSrc={data.mobileBgSrc} isDark={isDark} />
      <div className={styles.row}>
        <div className={styles.formCol}>
          <SplitFormBody
            heading={data.heading}
            submitButtonText={data.submitButtonText}
            ctaIconSrc={data.ctaIconSrc}
            captchaIconSrc={data.captchaIconSrc}
          />
        </div>
        <div className={styles.infoCol}>
          <PebbleInfoCard
            logoSrc={isDark ? data.logoWhiteSrc : data.logoSrc}
            slogan={data.slogan}
            phone={data.phone}
            phoneHref={data.phoneHref}
            email={data.email}
            emailHref={data.emailHref}
            mobileBgSrc={data.mobileBgSrc}
            isDark={isDark}
          />
        </div>
      </div>
    </section>
  );
}
