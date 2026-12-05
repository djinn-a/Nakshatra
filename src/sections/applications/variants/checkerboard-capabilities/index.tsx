// Single responsibility: Checkerboard Capabilities section shell (2-col mobile / 8-col centered desktop).
import type { SectionRendererProps } from "@/types";
import type { ApplicationsConfig } from "../../schema";
import { CapabilityCard } from "./components/capability-card";
import { CAPABILITIES_ITEMS, resolveCapabilitiesTitle } from "./constants/capabilities-data";
import { resolveCapabilitiesThemeVars } from "./constants/capabilities-theme";
import styles from "./styles/capabilities-layout.module.css";

export function CheckerboardCapabilitiesApplications({
  config,
  theme,
  surface,
}: Readonly<SectionRendererProps<ApplicationsConfig>>) {
  const title = resolveCapabilitiesTitle(config);
  const themeVars = resolveCapabilitiesThemeVars(theme, surface);

  return (
    <section
      id="capabilities"
      aria-label={title}
      style={themeVars}
      className={styles.section}
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.heading}>{title}</h2>
        </div>
        <div className={styles.grid}>
          {CAPABILITIES_ITEMS.map((item, index) => (
            <CapabilityCard
              key={item.title}
              capability={item}
              index={index}
              gridClassName={index === 4 ? styles.rowTwoStart : styles.spanTwo}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
