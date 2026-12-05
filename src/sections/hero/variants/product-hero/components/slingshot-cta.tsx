// Single responsibility: Leaf-shaped interactive CTA anchor with 1.45s slingshot droplet launch.
"use client";

import { useSlingshotCta } from "../hooks/use-slingshot-cta";
import styles from "../styles/slingshot-cta.module.css";
import { SlingshotCtaIcon } from "./slingshot-cta-icon";

interface SlingshotCtaProps {
  label: string;
  href: string;
}

export function SlingshotCta({ label, href }: Readonly<SlingshotCtaProps>) {
  const { containerRef, labelRef, iconRef, isActive, handleClick } = useSlingshotCta();

  return (
    <a ref={containerRef} href={href} onClick={handleClick} className={styles.button}>
      <span ref={labelRef} className={`${styles.labelTrack} ${isActive ? styles.labelTrackActive : ""}`.trim()}>
        {label}
      </span>
      <SlingshotCtaIcon isActive={isActive} iconRef={iconRef} />
    </a>
  );
}
