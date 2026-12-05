"use client";
// Single responsibility: TarpaulinProductHero media column with mobile sloped bg & responsive product visual.

import styles from "../styles/tarpaulin-hero-media.module.css";
import { TarpaulinHeroBg } from "./tarpaulin-hero-bg";

interface Props {
  imageSrc: string;
  imageAlt: string;
}

export function TarpaulinHeroMedia({ imageSrc, imageAlt }: Readonly<Props>) {
  return (
    <div className={styles.mediaCol}>
      <div className={styles.mobileBgWrap} aria-hidden="true">
        <TarpaulinHeroBg variant="mobile" className={styles.mobileBgSvg} />
      </div>
      <div className={styles.productFrame}>
        <img src={imageSrc} alt={imageAlt} loading="eager" className={styles.productImg} />
      </div>
    </div>
  );
}
