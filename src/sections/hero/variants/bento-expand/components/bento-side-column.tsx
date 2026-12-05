// Single responsibility: Renders a 2-card side column in the 5-card sharp bento collage.

import Image from "next/image";
import type { BentoSideCard } from "../constants/bento-hero.data";

interface BentoSideColumnProps {
  readonly cards: readonly BentoSideCard[];
  readonly className?: string;
}

export function BentoSideColumn({ cards, className = "" }: BentoSideColumnProps) {
  return (
    <div className={`flex w-full flex-col gap-4 sm:flex-row lg:h-[min(764px,92svh)] lg:w-80 xl:w-[348px] lg:flex-col lg:gap-5 ${className}`}>
      {cards.map((card) => (
        <div
          key={card.id}
          className="relative h-full w-full flex-1 overflow-hidden rounded-none bg-transparent lg:aspect-auto"
        >
          <Image
            src={card.image}
            alt={card.alt}
            fill
            loading="lazy"
            fetchPriority="low"
            decoding="async"
            sizes="(max-width: 1024px) 50vw, 348px"
            className="object-cover object-center"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.52) 55%, rgba(0,0,0,0.88) 100%)",
            }}
          />
          <span className="absolute inset-x-3 bottom-3 z-10 font-(family-name:--font-dm-sans) text-sm font-semibold leading-5 text-white sm:bottom-5 sm:left-5 sm:text-xl lg:bottom-6 lg:left-6 lg:text-2xl lg:leading-8">
            {card.title}
          </span>
        </div>
      ))}
    </div>
  );
}
