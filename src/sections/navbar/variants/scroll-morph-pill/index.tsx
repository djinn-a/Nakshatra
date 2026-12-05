"use client";
import { useCallback, useId, useRef, useState } from "react";
import Link from "next/link";
import type { SectionRendererProps } from "@/types";
import { NAVBAR_DEFAULT_CONFIG, type NavbarConfig } from "../../schema";
import { Button3D } from "./components/button-3d";
import { HamburgerButton } from "./components/hamburger-button";
import { MobileDrawer } from "./components/mobile-drawer";
import { useBodyScrollLock } from "./hooks/use-body-scroll-lock";
import { useScrollMorph } from "./hooks/use-scroll-morph";
import { buildMorphVars } from "./morph-vars";
import bar from "./styles/bar.module.css";

export function ScrollMorphPillNavbar({ config, theme, resolvedTokens }: SectionRendererProps<NavbarConfig>) {
  const cfg: NavbarConfig = { ...NAVBAR_DEFAULT_CONFIG, ...config };
  const [open, setOpen] = useState(false);
  const drawerId = useId();
  const shellRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useBodyScrollLock(open, close);
  const { progress, isDesktop, reducedMotion } = useScrollMorph(shellRef);
  const logoSrc = theme.id === "midnight-dark" ? cfg.logo.blueSrc || "/logo-white.svg" : cfg.logo.lightSrc || "/logo-dark.svg";
  const vars = buildMorphVars(theme, resolvedTokens, progress, isDesktop && !reducedMotion);

  return (
    <div ref={shellRef} className={bar.shell} style={vars}>
      <header className={bar.header} data-open={open}>
        <nav className={bar.nav} aria-label="Primary">
          <Link href={cfg.logo.href || "/"} className={bar.logoLink} aria-label={cfg.logo.ariaLabel} onClick={close}>
            <img src={logoSrc} alt={cfg.logo.alt} className={bar.logoImg} />
          </Link>
          <div className={bar.desktopGroup}>
            <div aria-hidden="true" className={bar.leftSpacer} />
            <div className={bar.links}>
              {cfg.items.map((item) => (<Link key={item.id} href={item.href || "/"} className={bar.link}>{item.label}</Link>))}
            </div>
            <div aria-hidden="true" className={bar.rightSpacer} />
            <Button3D href={cfg.cta.href}>{cfg.cta.label}</Button3D>
          </div>
          <HamburgerButton isOpen={open} onToggle={() => setOpen((v) => !v)} openLabel={cfg.a11y.openMenu} closeLabel={cfg.a11y.closeMenu} controlsId={drawerId} />
        </nav>
      </header>
      <MobileDrawer id={drawerId} isOpen={open} onClose={close} items={cfg.items} cta={cfg.cta} closeLabel={cfg.a11y.closeMenu} />
    </div>
  );
}
