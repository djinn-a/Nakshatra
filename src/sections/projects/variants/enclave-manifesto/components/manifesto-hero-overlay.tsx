// Single responsibility: Container-fluid hero heading overlay with DM Sans and Playfair typography for card 01.

import { ENCLAVE_MANIFESTO_HERO } from "../constants/enclave-manifesto.data";
import stageStyles from "../styles/enclave-manifesto-stage.module.css";
import trackStyles from "../styles/enclave-manifesto-track.module.css";

export function ManifestoHeroOverlay() {
  return (
    <div className={`${trackStyles.heroOverlay} ${stageStyles.heroOverlayAnim} pointer-events-none select-none`}>
      <span className="block font-(family-name:--font-dm-sans) text-[clamp(0.625rem,1.1cqi,0.75rem)] font-medium tracking-[0.22em] text-white/90 uppercase">
        {ENCLAVE_MANIFESTO_HERO.eyebrow}
      </span>
      <h2 className="mt-2.5 font-(family-name:--font-playfair) text-[clamp(1.65rem,5.2cqi,5rem)] leading-[1.08] font-semibold tracking-[-0.015em] text-stone-100">
        <span className="block">{ENCLAVE_MANIFESTO_HERO.titleLine1}</span>
        <span className="block">{ENCLAVE_MANIFESTO_HERO.titleLine2}</span>
      </h2>
    </div>
  );
}
