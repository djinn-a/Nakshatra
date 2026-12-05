import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import type { SectionRendererProps } from "@/types";
import { FOOTER_DEFAULT_CONFIG, type FooterConfig } from "../../schema";
import { FooterLinks } from "./components/footer-links";
import { FooterSocials } from "./components/footer-socials";
import { FooterWatermark } from "./components/footer-watermark";
import { FOOTER_ADDRESS } from "./data";
import content from "./styles/content.module.css";
import shell from "./styles/shell.module.css";
import mobile from "./styles/mobile.module.css";

export function RoundedCtaWatermarkFooter({ config, theme, resolvedTokens }: SectionRendererProps<FooterConfig>) {
  const cfg = { ...FOOTER_DEFAULT_CONFIG, ...config };
  const brand = cfg.brandName && cfg.brandName !== FOOTER_DEFAULT_CONFIG.brandName ? cfg.brandName : "Vserve Group";
  const cssVars = {
    "--ns-bg": resolvedTokens.bg, "--ns-card": resolvedTokens.cardBg, "--ns-accent": resolvedTokens.accentBg,
    "--ns-accent-fg": resolvedTokens.accentFg, "--ns-font-display": theme.fontDisplay, "--ns-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <div className={shell.wrap} style={cssVars}>
      <footer className={`${shell.footer} ${mobile.footer}`}>
        <FooterWatermark label={brand} className={shell.watermark} />
        <div className={`${shell.inner} ${mobile.inner}`}>
          <div>
            <div className={`${shell.cta} ${mobile.cta}`}>
              <p className={`${shell.ctaText} ${mobile.ctaText}`}><span>Let&rsquo;s build what</span><span>comes <em>next.</em></span></p>
            </div>
            <div className={`${content.main} ${mobile.main}`}>
              <div className={`${content.brand} ${mobile.brand}`}>
                <Link href="#top" className={`${content.logo} ${mobile.logo}`}>{brand}</Link>
                <address className={`${content.address} ${mobile.address}`}>{FOOTER_ADDRESS}</address>
                <FooterSocials />
              </div>
              <FooterLinks />
            </div>
          </div>
          <div className={`${content.bottom} ${mobile.bottom}`}>
            <p>{cfg.copyrightText || "© 2026 Vserve Group"}</p>
            <p><Link href="#privacy">Privacy</Link> · <Link href="#terms">Terms</Link></p>
            <a href="#top" className={content.backToTop}>Back to top <ArrowUp size={14} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
