// Single responsibility: Product Hero media stage combining product visual & floating badges.
import type { ClientServedData, HelpChatData } from "../constants/product-hero.data";
import styles from "../styles/product-hero-media.module.css";
import { ProductHeroBadges } from "./product-hero-badges";

interface ProductHeroMediaProps {
  mainImageSrc: string;
  alt: string;
  helpChat: HelpChatData;
  clientServed: ClientServedData;
}

export function ProductHeroMedia({ mainImageSrc, alt, helpChat, clientServed }: Readonly<ProductHeroMediaProps>) {
  return (
    <div className={styles.mediaOuter}>
      <div className={styles.mediaInner}>
        <div className={styles.imageFrame}>
          <img src={mainImageSrc} alt={alt} width={727} height={627} className={styles.heroImg} />
        </div>
        <ProductHeroBadges helpChat={helpChat} clientServed={clientServed} />
      </div>
    </div>
  );
}
