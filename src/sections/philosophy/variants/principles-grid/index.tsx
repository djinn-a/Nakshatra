// Single responsibility: Principles Grid philosophy variant with 01-04 watermark cards.
import type { SectionRendererProps } from "@/types";
import type { PhilosophyConfig } from "../../schema";
import { PrincipleItem } from "./components/principle-item";
import { PrinciplesHeader } from "./components/principles-header";
import { resolvePrinciplesData } from "./constants/principles-data";
import { resolvePrinciplesThemeVars } from "./constants/principles-theme";
import gridStyles from "./styles/principles-grid.module.css";
import headerStyles from "./styles/principles-header.module.css";

export function PrinciplesGridPhilosophy({
  config,
  theme,
  surface,
}: Readonly<SectionRendererProps<PhilosophyConfig>>) {
  const data = resolvePrinciplesData(config);
  const themeVars = resolvePrinciplesThemeVars(theme, surface);

  return (
    <section aria-label={data.title} style={themeVars} className={headerStyles.section}>
      <div className={headerStyles.container}>
        <PrinciplesHeader
          eyebrow={data.eyebrow}
          title={data.title}
          description={data.description}
        />
        <div className={gridStyles.grid}>
          {data.principles.map((principle, index) => (
            <PrincipleItem
              key={principle.number}
              principle={principle}
              isLast={index === data.principles.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
