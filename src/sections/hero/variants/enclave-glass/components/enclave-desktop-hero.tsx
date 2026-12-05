// Single responsibility: Desktop/tablet (>=640px) split frosted-glass hero stage with seam-flush copy.
import type { EnclaveResolvedCopy } from "../constants/enclave-hero.data";
import desktopStyles from "../styles/enclave-desktop.module.css";
import mobileStyles from "../styles/enclave-mobile.module.css";
import shellStyles from "../styles/enclave-shell.module.css";
import { EnclaveGlassPane } from "./enclave-glass-pane";

export function EnclaveDesktopHero({ copy }: { copy: EnclaveResolvedCopy }) {
  return (
    <div className={`${shellStyles.desktopHero} ${mobileStyles.desktopHide}`}>
      <div className={shellStyles.bgWrapper}>
        <img src={copy.imageUrl} alt={copy.imageAlt} fetchPriority="high" className={shellStyles.bgImage} />
        <div className={shellStyles.bgScrim} />
      </div>

      <EnclaveGlassPane line1Right={copy.line1Right} line2Right={copy.line2Right} />

      <div aria-hidden="true" className={shellStyles.bottomDome} />
      <div aria-hidden="true" className={shellStyles.transitionHeading}>{copy.transitionText}</div>

      <h1 className={shellStyles.srOnly}>{copy.fullHeading}</h1>
      <div className={desktopStyles.leftCopy}>
        <div aria-hidden="true" className={desktopStyles.leftHeading}>{copy.line1Left}</div>
        <p className={desktopStyles.subtitle}>{copy.subtitle}</p>
      </div>
    </div>
  );
}
