"use client";
// Single responsibility: Hero-white Slingshot CTA button for Get Started Banner with safe preview click handling.
import { useCtaSlingshot } from "../hooks/use-cta-slingshot";
import styles from "../styles/cta-slingshot.module.css";
import { CtaSlingshotIcon } from "./cta-slingshot-icon";

export interface CtaSlingshotButtonProps {
  readonly label: string;
  readonly href: string;
}

export function CtaSlingshotButton({ label, href }: CtaSlingshotButtonProps) {
  const { containerRef, labelRef, iconRef, isActive, triggerAnimation } = useCtaSlingshot();

  const handleClick = () => {
    triggerAnimation();
    if (href.startsWith("#") && href.length > 1) {
      document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <button ref={containerRef} type="button" onClick={handleClick} className={styles.button}>
      <span ref={labelRef} className={`${styles.labelTrack} ${isActive ? styles.labelTrackActive : ""}`.trim()}>
        {label}
      </span>
      <CtaSlingshotIcon isActive={isActive} iconRef={iconRef} />
    </button>
  );
}
