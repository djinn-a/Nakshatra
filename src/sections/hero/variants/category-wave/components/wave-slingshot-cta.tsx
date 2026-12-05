"use client";
// Single responsibility: Category Wave Hero Slingshot CTA button with safe preview interaction.
import { useWaveSlingshot } from "../hooks/use-wave-slingshot";
import styles from "../styles/wave-slingshot.module.css";
import { WaveSlingshotIcon } from "./wave-slingshot-icon";

export interface WaveSlingshotCtaProps {
  readonly label: string;
  readonly href: string;
}

export function WaveSlingshotCta({ label, href }: WaveSlingshotCtaProps) {
  const { containerRef, labelRef, iconRef, isActive, triggerAnimation } = useWaveSlingshot();

  const handleClick = () => {
    triggerAnimation();
    if (href.startsWith("#") && href.length > 1) {
      const target = document.getElementById(href.slice(1));
      target?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <button ref={containerRef} type="button" onClick={handleClick} className={styles.button}>
      <span ref={labelRef} className={`${styles.labelTrack} ${isActive ? styles.labelTrackActive : ""}`.trim()}>
        {label}
      </span>
      <WaveSlingshotIcon isActive={isActive} iconRef={iconRef} />
    </button>
  );
}
