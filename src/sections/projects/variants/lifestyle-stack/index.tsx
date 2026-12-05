import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import { PROJECTS_DEFAULT_CONFIG, type ProjectsConfig } from "../../schema";
import { LifestyleCardStage } from "./components/lifestyle-card-stage";
import { LifestyleHeader } from "./components/lifestyle-header";
import trackStyles from "./styles/lifestyle-track.module.css";

export function LifestyleStackProjects({ config, theme, surface, resolvedTokens }: SectionRendererProps<ProjectsConfig>) {
  const c = { ...PROJECTS_DEFAULT_CONFIG, ...config };
  const cards = Array.isArray(c.cards) && c.cards.length > 0 ? c.cards : PROJECTS_DEFAULT_CONFIG.cards;
  const isDark = surface === "dark" || (surface !== "light" && theme.id === "midnight-dark");
  const vars = {
    "--ls-bg": isDark ? "#09090b" : "#f5f2ea",
    "--ls-heading": isDark ? "#fafafa" : "#24251f",
    "--ls-body": isDark ? "#a1a1aa" : "#666666",
    "--ls-ink-grad": isDark
      ? "linear-gradient(110deg, #34d399 0%, #6ee7b7 25%, #fbbf24 45%, #34d399 60%, #71717a 72%, #71717a 100%)"
      : "linear-gradient(110deg, #1d4734 0%, #2f6b4f 22%, #d29b42 42%, #1d4734 56%, #a8a29e 68%, #a8a29e 100%)",
  } as CSSProperties;

  return (
    <section aria-label={c.sectionLabel} style={vars} className={`${trackStyles.lifestyleTrack} px-0 py-0`}>
      <div className={trackStyles.stickyViewport}>
        <LifestyleHeader headingPrefix={c.headingPrefix} headingAccent={c.headingAccent} description={c.description} />
        <LifestyleCardStage cards={cards} />
      </div>
    </section>
  );
}
