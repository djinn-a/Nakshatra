"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import type { NavTheme } from "./types";

const FALLBACK_TOP_BAR_SCROLL_THRESHOLD = 36;
const NAVBAR_OVERLAP_OFFSET = 96;

export interface NavScrollState { pathname: string; isPinned: boolean; theme: NavTheme; }

export function useNavScroll(): NavScrollState {
  const pathname = usePathname();
  const [scrollState, setScrollState] = useState<Omit<NavScrollState, "pathname">>({ isPinned: false, theme: "light" });

  useEffect(() => {
    let rafId: number | null = null;
    let topBar = document.querySelector<HTMLElement>('header > [data-top-bar="true"]');
    let hero = document.querySelector<HTMLElement>("main section, section");
    let footer = document.querySelector<HTMLElement>('footer[role="contentinfo"], footer');

    const evaluateScroll = () => {
      if (!topBar || !topBar.isConnected) topBar = document.querySelector<HTMLElement>('header > [data-top-bar="true"]');
      if (topBar?.closest('[data-static-preview="true"]')) return;
      if (!hero || !hero.isConnected) hero = document.querySelector<HTMLElement>("main section, section");
      if (!footer || !footer.isConnected) footer = document.querySelector<HTMLElement>('footer[role="contentinfo"], footer');
      const scrollY = window.scrollY;
      const isPinned = topBar ? topBar.getBoundingClientRect().bottom <= 0 : scrollY > FALLBACK_TOP_BAR_SCROLL_THRESHOLD;
      const isPastHero = hero ? hero.getBoundingClientRect().bottom <= NAVBAR_OVERLAP_OFFSET : scrollY > NAVBAR_OVERLAP_OFFSET;
      const isOverFooter = footer ? footer.getBoundingClientRect().top <= NAVBAR_OVERLAP_OFFSET : false;
      const nextTheme: NavTheme = isPastHero && !isOverFooter ? "blue" : "light";
      setScrollState((prev) => (prev.isPinned === isPinned && prev.theme === nextTheme ? prev : { isPinned, theme: nextTheme }));
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => { evaluateScroll(); rafId = null; });
    };
    evaluateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  return { ...scrollState, pathname };
}
