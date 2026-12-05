// Single responsibility: Renders the desktop sticky Playfair heading and DM Sans subtitle.

import { HARMONY_HEADING } from "../constants/harmony-deck.data";
import trackStyles from "../styles/harmony-track.module.css";

export function HarmonyHeading() {
  return (
    <div className={`${trackStyles.headingWrap} mx-auto flex w-full max-w-[988px] flex-col items-center justify-start px-4`}>
      <div className="flex w-full flex-col items-center justify-start gap-1.5 sm:gap-2">
        <h2 className="self-stretch text-center font-(family-name:--font-playfair) text-2xl font-semibold leading-tight text-(--hd-title) transition-colors duration-300 sm:text-5xl sm:leading-[56px]">
          {HARMONY_HEADING.title}
        </h2>
        <p className="mx-auto max-w-[920px] self-stretch text-center font-(family-name:--font-dm-sans) text-xs font-normal leading-5 text-(--hd-subtitle) transition-colors duration-300 sm:text-lg sm:leading-7 lg:text-xl lg:leading-8">
          {HARMONY_HEADING.description}
        </p>
      </div>
    </div>
  );
}
