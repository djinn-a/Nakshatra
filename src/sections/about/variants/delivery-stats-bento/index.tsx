// Single responsibility: Delivery Stats Bento section shell composing narrative & overhanging bento collage.
import type { SectionRendererProps } from "@/types";
import type { AboutConfig } from "../../schema";
import { BentoMediaGrid } from "./components/bento-media-grid";
import { FloatingStats } from "./components/floating-stats";
import { resolveDeliveryBentoData } from "./constants/delivery-data";
import { resolveDeliveryThemeVars } from "./constants/delivery-theme";
import styles from "./styles/delivery-layout.module.css";

export function DeliveryStatsBentoAbout({
  config,
  theme,
  surface,
}: Readonly<SectionRendererProps<AboutConfig>>) {
  const data = resolveDeliveryBentoData(config);
  const themeVars = resolveDeliveryThemeVars(theme, surface);

  return (
    <section
      id="delivery-bento"
      aria-label={data.heading}
      style={themeVars}
      className={styles.section}
    >
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.leftCol}>
            <h2 className={styles.heading}>{data.heading}</h2>
            <div className={styles.paragraphs}>
              {data.paragraphs.map((text) => (
                <p key={text.slice(0, 24)} className={styles.paragraph}>{text}</p>
              ))}
            </div>
          </div>

          <div className={styles.rightCol}>
            <BentoMediaGrid data={data} />
            <FloatingStats stats={data.stats} />
          </div>
        </div>
      </div>
    </section>
  );
}
