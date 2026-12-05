import type { CSSProperties } from "react";
import type { SectionRendererProps } from "@/types";
import { FOOTER_DEFAULT_CONFIG, type FooterConfig } from "../../schema";
import { FooterBottomBar } from "./components/footer-bottom-bar";
import { FooterBrand } from "./components/footer-brand";
import { FooterCanopy } from "./components/footer-canopy";
import { FooterColumns } from "./components/footer-columns";
import { FooterContact } from "./components/footer-contact";
import shell from "./styles/shell.module.css";

export function CanopySilhouetteFooter({ config, theme, resolvedTokens }: SectionRendererProps<FooterConfig>) {
  const cfg: FooterConfig = { ...FOOTER_DEFAULT_CONFIG, ...config };
  const isDark = theme.id === "midnight-dark";
  const logoSrc = cfg.logoUrl && !cfg.logoUrl.startsWith("http") ? cfg.logoUrl : "/logo-white.svg";
  const cssVars = {
    "--ns-bg": resolvedTokens.bg,
    "--ns-card": isDark ? "#151D15" : "#20291F",
    "--ns-fg": "#F5F2EA",
    "--ns-muted": "rgba(245, 242, 234, 0.72)",
    "--ns-border": "rgba(245, 242, 234, 0.14)",
    "--ns-accent": "#CA8522",
    "--ns-accent-fg": "#FFFFFF",
    "--ns-font-display": theme.fontDisplay,
    "--ns-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <footer className={shell.wrap} style={cssVars}>
      <FooterCanopy />
      <div className={shell.body}>
        <div className={shell.container}>
          <div className={shell.topGrid}>
            <FooterBrand brandName={cfg.brandName} logoSrc={logoSrc} description={cfg.description} socials={cfg.socials} />
            <div className={shell.navGroup}>
              <FooterColumns companyHeading={cfg.companyHeading} companyLinks={cfg.companyLinks} hoursHeading={cfg.hoursHeading} hours={cfg.hours} />
              <FooterContact heading={cfg.locationHeading} addresses={cfg.addresses} />
            </div>
          </div>
          <FooterBottomBar copyrightText={cfg.copyrightText} />
        </div>
      </div>
    </footer>
  );
}
