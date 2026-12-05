import type { ReactNode, Ref } from "react";

export interface TrustedByLogo {
  id: string;
  name: string;
  src: string;
  colorSrc?: string;
  width: number;
  height: number;
}

export interface LogoTrackProps {
  readonly logos: readonly TrustedByLogo[];
  readonly speedSeconds?: number;
}

export interface LogoItemProps {
  readonly logo: TrustedByLogo;
  readonly isDecorative?: boolean;
}

export type InfiniteSliderResponsiveMode = "all" | "desktop-only";
export type InfiniteSliderDirection = "left" | "right";

export interface InfiniteSliderProps {
  children: ReactNode;
  ariaLabel: string;
  speedSeconds?: number;
  direction?: InfiniteSliderDirection;
  pauseOnHover?: boolean;
  inertClones?: boolean;
  responsiveMode?: InfiniteSliderResponsiveMode;
  repeatCount?: number;
  gap?: string;
  desktopGap?: string;
  viewportRef?: Ref<HTMLDivElement>;
  className?: string;
}
