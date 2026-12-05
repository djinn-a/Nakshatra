"use client";

import { useId } from "react";
import type { SectionRendererProps } from "@/types";
import { TRUSTED_BY_DEFAULT_CONFIG, type TrustedByConfig } from "../../schema";
import { LogoTrack } from "./components/logo-track";
import type { TrustedByLogo } from "./types";

export function InfiniteMarqueeTrustedBy({ config, theme, surface, resolvedTokens }: SectionRendererProps<TrustedByConfig>) {
  const headingId = useId();
  const c = { ...TRUSTED_BY_DEFAULT_CONFIG, ...config };
  const effectiveSurface = surface === "inherit" ? theme.defaultSurface : surface;
  const logoSrc = effectiveSurface === "dark" || effectiveSurface === "accent" ? c.darkLogoSrc : c.lightLogoSrc;
  const count = Math.max(1, Number(c.repeatPerSequence) || 6);
  const speed = Math.max(5, Number(c.speedSeconds) || 30);

  const logos: TrustedByLogo[] = Array.from({ length: count }, (_, idx) => ({
    id: `partner-${idx + 1}`,
    name: c.logoName,
    src: logoSrc,
    width: c.logoWidth,
    height: c.logoHeight,
  }));

  return (
    <section
      aria-labelledby={headingId}
      className="w-full overflow-hidden py-8 transition-colors duration-300 md:py-[60px]"
      style={{ backgroundColor: resolvedTokens.bg, color: resolvedTokens.fg }}
    >
      <div className="w-full">
        <h2
          id={headingId}
          className="mb-6 text-center text-xl font-bold uppercase leading-7 tracking-normal md:mb-[60px]"
          style={{ color: resolvedTokens.fg }}
        >
          {c.heading}
        </h2>
        <LogoTrack logos={logos} speedSeconds={speed} />
      </div>
    </section>
  );
}
