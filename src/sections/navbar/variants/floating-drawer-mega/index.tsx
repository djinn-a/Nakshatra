"use client";
import { useEffect, useId, useState, type CSSProperties } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import type { SectionRendererProps } from "@/types";
import { NAVBAR_DEFAULT_CONFIG, type NavbarConfig } from "../../schema";
import { MegaDrawer } from "./components/mega-drawer";
import bar from "./styles/bar.module.css";
import mobile from "./styles/mobile.module.css";

export function FloatingDrawerMegaNavbar({ config, theme, resolvedTokens }: SectionRendererProps<NavbarConfig>) {
  const cfg = { ...NAVBAR_DEFAULT_CONFIG, ...config };
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const cssVars = {
    "--ns-bg": resolvedTokens.bg, "--ns-fg": resolvedTokens.fg, "--ns-muted": resolvedTokens.mutedFg,
    "--ns-card": resolvedTokens.cardBg, "--ns-border": resolvedTokens.border,
    "--ns-accent": resolvedTokens.accentBg, "--ns-accent-fg": resolvedTokens.accentFg,
    "--ns-font-display": theme.fontDisplay, "--ns-font-body": theme.fontBody,
  } as CSSProperties;

  return (
    <header className={`${bar.header} ${mobile.header}`} data-open={open} style={cssVars}>
      <div className={`${bar.bar} ${mobile.bar}`}>
        <button type="button" className={`${bar.toggle} ${mobile.toggle}`} aria-expanded={open} aria-controls={menuId} aria-label={open ? cfg.a11y.closeMenu : cfg.a11y.openMenu} onClick={() => setOpen((v) => !v)}>
          {open ? <X className={`${bar.cross} ${mobile.cross}`} /> : <span className={`${bar.lines} ${mobile.lines}`} aria-hidden="true"><span /><span /><span /></span>}
        </button>
        <Link href={cfg.logo.href || "/"} className={`${bar.logo} ${mobile.logo}`} aria-label={cfg.logo.ariaLabel} onClick={() => setOpen(false)}>
          <span className={bar.logoDot} aria-hidden="true" />
          <span>{cfg.logo.alt || "Vserve"}</span>
        </Link>
      </div>
      <MegaDrawer id={menuId} open={open} onClose={() => setOpen(false)} />
    </header>
  );
}
