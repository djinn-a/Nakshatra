"use client";
// Single responsibility: Theme-adaptive rAF-driven 3D Stacked Card Deck lifestyle section variant.

import { useRef } from "react";
import type { SectionRendererProps } from "@/types";
import type { LifestyleConfig } from "../../schema";
import { HarmonyHeading } from "./components/harmony-heading";
import { HarmonyMobileSection } from "./components/harmony-mobile-section";
import { HarmonyStage } from "./components/harmony-stage";
import { HARMONY_CARDS, HARMONY_HEADING } from "./constants/harmony-deck.data";
import { resolveHarmonyThemeVars } from "./constants/harmony-theme";
import { useHarmonyScroll } from "./hooks/use-harmony-scroll";
import trackStyles from "./styles/harmony-track.module.css";

export function HarmonyDeckLifestyle({ theme, surface, resolvedTokens }: SectionRendererProps<LifestyleConfig>) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const themeVars = resolveHarmonyThemeVars(theme, surface, resolvedTokens);
  useHarmonyScroll(sectionRef, HARMONY_CARDS.length);

  return (
    <section
      ref={sectionRef}
      aria-label={HARMONY_HEADING.title}
      style={themeVars}
      className={`${trackStyles.harmonyTrack} transition-colors duration-300`}
    >
      <div data-hd-desktop="" className={`${trackStyles.stickyViewport} hidden lg:flex`}>
        <HarmonyHeading />
        <HarmonyStage cards={HARMONY_CARDS} floatIndex={0} />
      </div>
      <HarmonyMobileSection cards={HARMONY_CARDS} />
    </section>
  );
}
