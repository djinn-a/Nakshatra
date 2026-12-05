// Single responsibility: 3-image bento collage (Vision hero + 2 square cards) for Delivery Stats Bento.
import type { DeliveryBentoData } from "../constants/delivery-data";
import styles from "../styles/delivery-media.module.css";

function SplitFirstWord({ text }: Readonly<{ text: string }>) {
  const [first, ...rest] = text.split(" ");
  return (
    <span className={styles.bottomLabel}>
      {first}
      {rest.length > 0 ? <><br />{rest.join(" ")}</> : null}
    </span>
  );
}

export function BentoMediaGrid({ data }: Readonly<{ data: DeliveryBentoData }>) {
  const descLines = data.mainImageDesc.split(". ");

  return (
    <>
      <div className={styles.topCard}>
        <img src={data.mainImage} alt={data.mainImageTitle} className={styles.img} />
        <div className={styles.topOverlay}>
          <span className={styles.topEyebrow}>{data.mainImageEyebrow}</span>
          <h3 className={styles.topTitle}>{data.mainImageTitle}</h3>
          <div className={styles.topDesc}>
            {descLines.map((line, i) => (
              <span key={line} className={styles.descLine}>
                {line}{i !== descLines.length - 1 ? "." : ""}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.bottomGrid}>
        <div className={styles.squareCard}>
          <img src={data.bottomLeftImage} alt={data.bottomLeftText} className={styles.img} />
          <div className={styles.bottomScrim} aria-hidden="true" />
          <div className={styles.bottomTextBox}><SplitFirstWord text={data.bottomLeftText} /></div>
        </div>
        <div className={styles.squareCard}>
          <img src={data.bottomRightImage} alt={data.bottomRightText} className={styles.img} />
          <div className={styles.bottomScrim} aria-hidden="true" />
          <div className={styles.bottomTextBox}><SplitFirstWord text={data.bottomRightText} /></div>
        </div>
      </div>
    </>
  );
}
