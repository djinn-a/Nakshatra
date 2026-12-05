// Single responsibility: Runs all 6 images through the diagonal card relay.

import type { ManifestoRelayChapter } from "../constants/enclave-manifesto.data";
import mStyles from "../styles/enclave-manifesto-mobile.module.css";
import rStyles from "../styles/enclave-manifesto-relay.module.css";
import stageStyles from "../styles/enclave-manifesto-stage.module.css";
import trackStyles from "../styles/enclave-manifesto-track.module.css";
import { getRelayStyle } from "../utils/manifesto-relay-styles";
import { ManifestoCardItem } from "./manifesto-card-item";
import { ManifestoHeroOverlay } from "./manifesto-hero-overlay";

interface ManifestoRelayCardsProps {
  readonly chapters: readonly ManifestoRelayChapter[];
}

export function ManifestoRelayCards({ chapters }: Readonly<ManifestoRelayCardsProps>) {
  return (
    <>
      {chapters.map((chapter, index) => {
        const isFirst = index === 0;
        const isFinal = index === chapters.length - 1;
        const cardClass = isFirst
          ? `${trackStyles.card01Stage} ${stageStyles.card01Anim} ${mStyles.mCard01}`
          : `${rStyles.relaySlotCard} ${isFinal ? rStyles.card03Relay : rStyles.card02Relay} ${isFinal ? mStyles.mCard03 : mStyles.mCard02}`;

        return (
          <ManifestoCardItem
            key={chapter.index}
            chapter={chapter}
            isFirst={isFirst}
            cardClass={cardClass}
            style={getRelayStyle(index, chapters.length)}
          />
        );
      })}
      <ManifestoHeroOverlay />
    </>
  );
}
