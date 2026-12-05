// Single responsibility: Leaf-shaped interactive CTA button with 1.45s slingshot + liquid droplet launch.
"use client";

import { useSlingshotCta } from "../hooks/use-slingshot-cta";
import styles from "../styles/slingshot-cta.module.css";
import { SlingshotCtaIcon } from "./slingshot-cta-icon";

interface SlingshotCtaProps {
  label: string;
}

export function SlingshotCta({ label }: Readonly<SlingshotCtaProps>) {
  const { containerRef, labelRef, iconRef, isActive, triggerAnimation } = useSlingshotCta();

  return (
    <button
      ref={containerRef}
      type="button"
      onClick={triggerAnimation}
      className={styles.button}
    >
      <span ref={labelRef} className={`${styles.labelTrack} ${isActive ? styles.labelTrackActive : ""}`.trim()}>
        {label}
      </span>
      <SlingshotCtaIcon isActive={isActive} iconRef={iconRef} />
    </button>
  );
}
