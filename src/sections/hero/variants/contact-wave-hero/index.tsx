// Single responsibility: Contact Wave Hero section combining full-bleed banner, concave SVG wave & copy.
import type { SectionRendererProps } from "@/types";
import type { HeroConfig } from "../../schema";
import { ContactHeroBanner } from "./components/contact-hero-banner";
import { ContactHeroCopy } from "./components/contact-hero-copy";
import { resolveContactWaveData } from "./constants/contact-wave-data";
import { resolveContactWaveThemeVars } from "./constants/contact-wave-theme";
import styles from "./styles/contact-wave-hero.module.css";

export function ContactWaveHero({
  config,
  theme,
  surface,
}: Readonly<SectionRendererProps<HeroConfig>>) {
  const data = resolveContactWaveData(config);
  const themeVars = resolveContactWaveThemeVars(theme, surface);

  return (
    <section
      id="contact-hero"
      aria-label={data.heading}
      style={themeVars}
      className={styles.section}
    >
      <ContactHeroBanner
        desktopBgSrc={data.desktopBgSrc}
        mobileBgSrc={data.mobileBgSrc}
        bgAlt={data.bgAlt}
      />
      <ContactHeroCopy
        eyebrow={data.eyebrow}
        heading={data.heading}
        description={data.description}
      />
    </section>
  );
}

