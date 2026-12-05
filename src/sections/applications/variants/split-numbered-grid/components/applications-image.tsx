// Single responsibility: Responsive 358x260 mobile -> 578x420 desktop showcase image for Applications.
import styles from "../styles/applications.module.css";

interface Props {
  imageSrc: string;
  imageAlt: string;
}

export function ApplicationsImage({ imageSrc, imageAlt }: Readonly<Props>) {
  return (
    <div className={styles.imageShell}>
      <div className={styles.imageDesktop}>
        <img src={imageSrc} alt={imageAlt} width={578} height={420} loading="lazy" className={styles.imgDesktop} />
      </div>
      <div className={styles.imageMobile}>
        <img src={imageSrc} alt={imageAlt} width={358} height={260} loading="lazy" className={styles.imgMobile} />
      </div>
    </div>
  );
}
