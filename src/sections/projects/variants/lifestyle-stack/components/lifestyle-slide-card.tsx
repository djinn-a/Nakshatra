import type { LifestyleCardItem } from "../../../schema";
import cardStyles from "../styles/lifestyle-cards.module.css";

interface Props {
  readonly card: LifestyleCardItem;
  readonly animClass?: string;
  readonly priority?: boolean;
}

export function LifestyleSlideCard({ card, animClass = "", priority = false }: Props) {
  return (
    <article className={`${cardStyles.slideCard} ${animClass} bg-stone-900`}>
      <img
        src={card.imageSrc}
        alt={card.imageAlt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className="h-full w-full object-cover object-center"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-neutral-400/0 to-black/75">
        <div className="mx-auto flex h-full w-full max-w-[1313px] flex-col items-center justify-end gap-1.5 px-6 pb-8 text-center sm:gap-2 sm:px-8 sm:pb-10 lg:items-start lg:text-left">
          <h3 className="max-w-[760px] font-(family-name:--font-playfair) text-lg font-semibold leading-snug text-white sm:text-2xl lg:text-3xl">
            {card.title}
          </h3>
          <p className="max-w-[720px] font-(family-name:--font-dm-sans) text-xs font-normal leading-5 text-white/90 sm:text-sm sm:leading-6 lg:text-base">
            {card.subtitle}
          </p>
        </div>
      </div>
    </article>
  );
}
