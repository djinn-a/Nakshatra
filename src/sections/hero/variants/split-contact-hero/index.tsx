// Single responsibility: Asymmetric 42/55 Split Contact Hero variant shell.
import type { SectionRendererProps } from "@/types";
import type { HeroConfig } from "../../schema";
import { ContactHeroMedia } from "./components/contact-hero-media";
import { ContactHeroText } from "./components/contact-hero-text";
import { resolveSplitContactHeroData } from "./constants/split-contact-data";
import { resolveSplitContactHeroThemeVars } from "./constants/split-contact-theme";
import styles from "./styles/split-contact-hero.module.css";

export function SplitContactHero({
  config,
  theme,
  surface,
}: Readonly<SectionRendererProps<HeroConfig>>) {
  const data = resolveSplitContactHeroData(config);
  const themeVars = resolveSplitContactHeroThemeVars(theme, surface);

  return (
    <section
      id="contact-hero"
      aria-label={data.title}
      style={themeVars}
      className={styles.section}
    >
      <div className={styles.shell}>
        <div className={styles.container}>
          <div className={styles.row}>
            <ContactHeroText
              eyebrow={data.eyebrow}
              title={data.title}
              description={data.description}
            />
            <ContactHeroMedia imageSrc={data.imageSrc} imageAlt={data.imageAlt} />
          </div>
        </div>
      </div>
    </section>
  );
}
