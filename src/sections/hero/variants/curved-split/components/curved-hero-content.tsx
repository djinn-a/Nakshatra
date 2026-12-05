// Single responsibility: Curved Split Hero 3-line heading, lead description, and Slingshot CTA block.
import type { CurvedHeadingLines } from "../constants/curved-hero.data";
import styles from "../styles/curved-content.module.css";
import { SlingshotCta } from "./slingshot-cta";

interface CurvedHeroContentProps {
  heading: CurvedHeadingLines;
  description: string;
  ctaText: string;
}

export function CurvedHeroContent({ heading, description, ctaText }: Readonly<CurvedHeroContentProps>) {
  const [firstWord, ...restLine1Words] = heading.line1.split(" ");
  const restLine1 = restLine1Words.join(" ");

  return (
    <div className={styles.content}>
      <div className={styles.textGroup}>
        <h1 className={styles.heading}>
          {firstWord}
          <br className={styles.mobileBreak} />
          {restLine1 ? ` ${restLine1} ` : " "}
          {heading.line2 ? (
            <>
              <br className={styles.desktopBreak} />
              {heading.line2}{" "}
            </>
          ) : null}
          {heading.line3 ? (
            <>
              <br className={styles.desktopBreak} />
              {heading.line3}
            </>
          ) : null}
        </h1>
        <p className={styles.desc}>{description}</p>
      </div>
      <SlingshotCta label={ctaText} />
    </div>
  );
}
