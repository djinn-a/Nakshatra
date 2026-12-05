// Single responsibility: Theme-adaptive Botanical Editorial FAQ variant entry point.

import type { SectionRendererProps } from "@/types";
import { FAQ_DEFAULT_CONFIG, type FaqConfig } from "../../schema";
import { FaqEditorialStage } from "./components/faq-editorial-stage";
import { resolveFaqThemeVars } from "./lib/faq-theme-vars";
import stageStyles from "./styles/faq-stage.module.css";

export function BotanicalEditorialFaq({ config, theme, surface, resolvedTokens }: SectionRendererProps<FaqConfig>) {
  const merged = { ...FAQ_DEFAULT_CONFIG, ...config };
  const vars = resolveFaqThemeVars(theme, surface, resolvedTokens);

  return (
    <section aria-label={merged.heading || "Frequently Asked Questions"} style={vars} className={stageStyles.sectionRoot}>
      <FaqEditorialStage config={merged} />
    </section>
  );
}
