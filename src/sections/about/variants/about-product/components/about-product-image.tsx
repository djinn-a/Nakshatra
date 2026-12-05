// Single responsibility: Responsive breakpoint-swapping product image container for AboutProduct.
import styles from "../styles/about-product.module.css";

interface Props {
  imageSrc: string;
  imageAlt: string;
}

export function AboutProductImage({ imageSrc, imageAlt }: Readonly<Props>) {
  return (
    <div className={styles.imageOuter}>
      <div className={styles.imageDesktop}>
        <img src={imageSrc} alt={imageAlt} width={468} height={458} loading="lazy" className={styles.imgFluid} />
      </div>
      <div className={styles.imageMobile}>
        <img src={imageSrc} alt={imageAlt} width={232} height={227} loading="lazy" className={styles.imgFixed} />
      </div>
    </div>
  );
}
