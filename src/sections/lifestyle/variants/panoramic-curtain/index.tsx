"use client";
// Single responsibility: Theme-adaptive 280svh sticky panoramic curtain-wipe lifestyle section variant.

import { useRef } from "react";
import type { SectionRendererProps } from "@/types";
import type { LifestyleConfig } from "../../schema";
import { PanoramicCardRow } from "./components/panoramic-card-row";
import { PanoramicHeader } from "./components/panoramic-header";
import { resolvePanoramicCopy } from "./constants/panoramic-copy";
import { resolvePanoramicThemeVars } from "./constants/panoramic-theme";
import { usePanoramicScroll } from "./hooks/use-panoramic-scroll";
import trackStyles from "./styles/panoramic-track.module.css";

export function PanoramicCurtainLifestyle({ config, theme, surface, resolvedTokens }: SectionRendererProps<LifestyleConfig>) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const copy = resolvePanoramicCopy(config);
  const themeVars = resolvePanoramicThemeVars(theme, surface, resolvedTokens);
  usePanoramicScroll(trackRef);

  return (
    <section
      aria-label={`${copy.headingLine1} ${copy.headingLine2}`}
      style={themeVars}
      className="relative z-20 w-full bg-(--pc-bg) px-0 py-10 transition-colors duration-300 sm:px-6 lg:py-0 xl:px-0"
    >
      <div ref={trackRef} className={trackStyles.panoramaTrack}>
        <div className={`${trackStyles.stickyStage} mx-auto w-full max-w-[1320px]`}>
          <PanoramicHeader
            headingLine1={copy.headingLine1}
            headingLine2={copy.headingLine2}
            subheading={copy.subheading}
          />
          <div className="w-full border-t border-(--pc-border)">
            {copy.cards.map((item) => (
              <PanoramicCardRow key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
