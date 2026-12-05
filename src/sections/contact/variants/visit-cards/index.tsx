// Single responsibility: Visit & Direct Contact Cards section with India map & 3-card grid.
import type { SectionRendererProps } from "@/types";
import type { ContactConfig } from "../../schema";
import { VisitContactCard } from "./components/visit-contact-card";
import { resolveVisitCardsData } from "./constants/visit-cards-data";
import { resolveVisitCardsThemeVars } from "./constants/visit-cards-theme";
import styles from "./styles/visit-cards.module.css";

export function VisitCardsContact({
  config,
  theme,
  surface,
}: Readonly<SectionRendererProps<ContactConfig>>) {
  const data = resolveVisitCardsData(config);
  const themeVars = resolveVisitCardsThemeVars(theme, surface);

  return (
    <div style={themeVars} className={styles.outer}>
      <div className={styles.inner}>
        <section id="contact-visit" aria-label={data.heading} className={styles.section}>
          <h2 className={styles.heading}>{data.heading}</h2>
          <div className={styles.mapWrap}>
            <img
              src={data.mapImage.src}
              alt={data.mapImage.alt}
              width={700}
              height={640}
              loading="lazy"
              className={styles.mapImg}
            />
          </div>
          <div className={styles.grid}>
            {data.cards.map((card) => (
              <VisitContactCard key={card.id} card={card} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

