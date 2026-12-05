// Single responsibility: Mobile (<=639px container) gold-arch hero stack with synced copy.
import type { EnclaveResolvedCopy } from "../constants/enclave-hero.data";
import mobileStyles from "../styles/enclave-mobile.module.css";

export function EnclaveMobileHero({ copy }: { copy: EnclaveResolvedCopy }) {
  return (
    <div className={mobileStyles.mobileHero}>
      <img src={copy.imageUrl} alt="" aria-hidden="true" className={mobileStyles.mobileBackdrop} />
      <div aria-hidden="true" className={mobileStyles.mobileScrim} />
      <div className={mobileStyles.mobileContent}>
        <h2 className={mobileStyles.mobileHeading}>
          {copy.mobileLine1}
          {copy.mobileLine2 ? (
            <>
              <br />
              {copy.mobileLine2}
            </>
          ) : null}
        </h2>
        <div className={mobileStyles.mobileArchPhoto}>
          <img src={copy.imageUrl} alt={copy.imageAlt} />
        </div>
        <p className={mobileStyles.mobileSubtitle}>{copy.subtitle}</p>
      </div>
    </div>
  );
}
