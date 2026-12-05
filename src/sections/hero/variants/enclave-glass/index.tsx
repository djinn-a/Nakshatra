// Single responsibility: Theme-adaptive Enclave Glass split frosted-glass + mobile gold-arch Hero variant.
import type { SectionRendererProps } from "@/types";
import { HERO_DEFAULT_CONFIG, type HeroConfig } from "../../schema";
import { EnclaveDesktopHero } from "./components/enclave-desktop-hero";
import { EnclaveMobileHero } from "./components/enclave-mobile-hero";
import { resolveEnclaveCopy } from "./constants/enclave-hero.data";
import { resolveEnclaveThemeVars } from "./constants/enclave-theme";
import shellStyles from "./styles/enclave-shell.module.css";

export function EnclaveGlassHero({ config, theme, surface }: SectionRendererProps<HeroConfig>) {
  const c = { ...HERO_DEFAULT_CONFIG, ...config };
  const copy = resolveEnclaveCopy(c);
  const vars = resolveEnclaveThemeVars(theme, surface);

  return (
    <section aria-label={copy.sectionLabel} style={vars} className={shellStyles.heroSection}>
      <div className={shellStyles.heroViewport}>
        <EnclaveDesktopHero copy={copy} />
        <EnclaveMobileHero copy={copy} />
      </div>
    </section>
  );
}
