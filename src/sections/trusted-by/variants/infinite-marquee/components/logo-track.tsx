import type { LogoTrackProps } from "../types";
import { InfiniteSlider } from "./infinite-slider";
import { LogoItem } from "./logo-item";

export function LogoTrack({ logos, speedSeconds = 30 }: Readonly<LogoTrackProps>) {
  return (
    <InfiniteSlider
      ariaLabel="Trusted by companies"
      responsiveMode="all"
      speedSeconds={speedSeconds}
      repeatCount={4}
      pauseOnHover={true}
      inertClones={false}
      gap="48px"
      desktopGap="80px"
      className="select-none"
    >
      {logos.map((logo) => (
        <LogoItem key={logo.id} logo={logo} />
      ))}
    </InfiniteSlider>
  );
}
