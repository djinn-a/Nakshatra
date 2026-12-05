// Single responsibility: Watermark Circle Grid Why-Choose-Us variant shell.
import type { SectionRendererProps } from "@/types";
import type { WhyChooseUsConfig } from "../../schema";
import { WhyWatermarkCard } from "./components/why-watermark-card";
import { resolveWatermarkGridData } from "./constants/why-data";
import { resolveWatermarkThemeVars } from "./constants/why-theme";
import styles from "./styles/why-shell.module.css";

export function WatermarkCircleGridWhyChooseUs({
  config,
  theme,
  resolvedTokens,
}: Readonly<SectionRendererProps<WhyChooseUsConfig>>) {
  const data = resolveWatermarkGridData(config);
  const themeVars = resolveWatermarkThemeVars(theme, resolvedTokens);

  return (
    <section id="why-choose-watermark" aria-label={data.title} style={themeVars} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.eyebrow}>{data.eyebrow}</h2>
          <h3 className={styles.title}>{data.title}</h3>
        </div>
        <div className={styles.grid}>
          {data.cards.map((card) => (
            <WhyWatermarkCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
