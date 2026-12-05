"use client";

import type { SectionRendererProps } from "@/types";
import { FOOTER_DEFAULT_CONFIG, type FooterConfig } from "../../schema";
import { FooterBrand } from "./components/footer-brand";
import { FooterCompany } from "./components/footer-company";
import { FooterCopyright } from "./components/footer-copyright";
import { FooterHours } from "./components/footer-hours";
import { FooterLocation } from "./components/footer-location";
import { FooterSocials } from "./components/footer-socials";
import { FooterSubscribe } from "./components/footer-subscribe";
import { resolveFooterThemeVars } from "./constants/footer-theme";
import grid from "./styles/footer-grid.module.css";
import shell from "./styles/footer-shell.module.css";

export function GlassmorphicBackdropFooter({
  config, theme, surface, resolvedTokens,
}: SectionRendererProps<FooterConfig>) {
  const c = { ...FOOTER_DEFAULT_CONFIG, ...config };
  const themeVars = resolveFooterThemeVars(theme, surface, resolvedTokens);
  const links = Array.isArray(c.companyLinks) && c.companyLinks.length > 0 ? c.companyLinks : FOOTER_DEFAULT_CONFIG.companyLinks;
  const hours = Array.isArray(c.hours) && c.hours.length > 0 ? c.hours : FOOTER_DEFAULT_CONFIG.hours;
  const addresses = Array.isArray(c.addresses) && c.addresses.length > 0 ? c.addresses : FOOTER_DEFAULT_CONFIG.addresses;
  const socials = Array.isArray(c.socials) && c.socials.length > 0 ? c.socials : FOOTER_DEFAULT_CONFIG.socials;

  return (
    <footer role="contentinfo" aria-label="Site Footer" className={shell.root} style={themeVars}>
      <img src={c.backdropImageUrl} alt="" aria-hidden="true" className={shell.backdropImg} />
      <div className={shell.glassCard}>
        <div className={grid.layout}>
          <div className={grid.areaBrand}>
            <FooterBrand brandName={c.brandName} logoUrl={c.logoUrl} description={c.description} />
          </div>
          <div className={grid.areaSocials}><FooterSocials heading={c.socialsHeading} socials={socials} /></div>
          <div className={grid.areaHours}><FooterHours heading={c.hoursHeading} hours={hours} /></div>
          <div className={grid.areaCompany}><FooterCompany heading={c.companyHeading} links={links} /></div>
          <div className={grid.areaLocation}><FooterLocation heading={c.locationHeading} addresses={addresses} /></div>
          <div className={grid.areaSubscribe}>
            <FooterSubscribe heading={c.newsletterHeading} placeholder={c.newsletterPlaceholder} buttonText={c.newsletterButtonText} />
          </div>
          <div className={grid.areaCopyright}><FooterCopyright copyrightText={c.copyrightText} /></div>
        </div>
      </div>
    </footer>
  );
}
