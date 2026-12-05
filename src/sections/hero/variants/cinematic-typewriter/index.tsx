// Single responsibility: Theme-adaptive Cinematic Typewriter full-bleed Ken Burns image Hero variant.
import type { SectionRendererProps } from "@/types";
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../schema";
import { TypewriterHeading } from "./components/typewriter-heading";
import { TypewriterImageBg } from "./components/typewriter-image-bg";
import { resolveTypewriterHeroData } from "./constants/typewriter-hero.data";
import { resolveTypewriterThemeVars } from "./constants/typewriter-theme";
import styles from "./styles/typewriter-shell.module.css";

export function CinematicTypewriterHero({ config, theme, surface, resolvedTokens }: SectionRendererProps<HeroConfig>) {
  const merged = { ...HERO_DEFAULT_CONFIG, ...config };
  const data = resolveTypewriterHeroData(merged);
  const vars = resolveTypewriterThemeVars(theme, surface, resolvedTokens);

  return (
    <section aria-label={data.sectionLabel} style={vars} className={styles.heroSection}>
      <TypewriterImageBg imageUrl={data.imageUrl} imageAlt={data.imageAlt} />
      <TypewriterHeading phrases={data.phrases} />
    </section>
  );
}
