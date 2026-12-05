"use client";
// Single responsibility: Theme-adaptive SplitCardAccordionFaq variant with split header + CSS grid accordion.

import type { SectionRendererProps } from "@/types";
import type { FaqConfig } from "../../schema";
import { SplitFaqAccordion } from "./components/split-faq-accordion";
import { SplitFaqHeader } from "./components/split-faq-header";
import { resolveSplitFaqThemeVars } from "./constants/split-faq-theme";
import styles from "./styles/split-faq.module.css";
import { resolveSplitFaqConfig } from "./utils/resolve-split-faq-config";

export function SplitCardAccordionFaq({ config, theme, surface, resolvedTokens }: SectionRendererProps<FaqConfig>) {
  const data = resolveSplitFaqConfig(config);
  const vars = resolveSplitFaqThemeVars(theme, surface, resolvedTokens);

  return (
    <section aria-label={data.heading} style={vars} className={styles.section}>
      <div className={styles.outer}>
        <div className={styles.splitRow}>
          <SplitFaqHeader
            eyebrow={data.eyebrow}
            heading={data.heading}
            description={data.description}
            ctaText={data.ctaText}
            ctaLink={data.ctaLink}
          />
          <SplitFaqAccordion items={data.items} />
        </div>
      </div>
    </section>
  );
}
