import Image from "next/image";
import type { WhyChooseUsCardItem } from "../../../schema";
import copyStyles from "../styles/card-copy.module.css";
import surfaceStyles from "../styles/card-surface.module.css";

const FALLBACK_IMAGE = "/assets/images/cliffside-glass-pavilion.webp";

export function WhyChooseUsCard({ card }: Readonly<{ card: Readonly<WhyChooseUsCardItem> }>) {
  const src = card.imageSrc || FALLBACK_IMAGE;

  return (
    <article className={surfaceStyles.card}>
      <Image
        src={src}
        alt={card.title}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1320px) 50vw, 644px"
        loading="lazy"
        className={surfaceStyles.cardBg}
      />
      <div aria-hidden="true" className={surfaceStyles.cardOverlay} />
      <span aria-hidden="true" className={surfaceStyles.watermark}>
        {card.number}
      </span>
      <div className={copyStyles.content}>
        <h3 className={copyStyles.title}>{card.title}</h3>
        <p className={copyStyles.desc}>{card.description}</p>
      </div>
    </article>
  );
}
