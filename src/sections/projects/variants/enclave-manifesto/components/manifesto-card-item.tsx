// Single responsibility: Renders one diagonal relay card image with gradient overlay.

import Image from "next/image";
import type { CSSProperties } from "react";
import type { ManifestoRelayChapter } from "../constants/enclave-manifesto.data";

interface ManifestoCardItemProps {
  readonly chapter: ManifestoRelayChapter;
  readonly isFirst: boolean;
  readonly cardClass: string;
  readonly style: CSSProperties;
}

export function ManifestoCardItem({ chapter, isFirst, cardClass, style }: Readonly<ManifestoCardItemProps>) {
  return (
    <div className={cardClass} style={style}>
      <Image
        src={chapter.imageSrc}
        alt={chapter.imageAlt}
        fill
        loading={isFirst ? "eager" : "lazy"}
        decoding="async"
        sizes={isFirst ? "100vw" : "(max-width: 1023px) 88vw, 48vw"}
        className="object-cover object-center"
      />
      {isFirst && (
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/50 via-black/15 to-transparent" />
      )}
    </div>
  );
}
