"use client";
// Single responsibility: 532/539 proportional 3-tile SVG-clipped collage stage with trust card overlay.

import { COLLAGE_TILE_SPECS } from "../constants/collage-paths";
import styles from "../styles/collage-stage.module.css";
import { ApplicationsTrustCard } from "./applications-trust-card";
import { CollageMaskedTile } from "./collage-masked-tile";

interface Props {
  images: { tile1: string; tile2: string; tile3: string };
  trustCard: { count: string; label: string; initials: readonly string[] };
}

const TILE_CLASS_MAP = {
  tile1: styles.tile1,
  tile2: styles.tile2,
  tile3: styles.tile3,
} as const;

export function ApplicationsCollage({ images, trustCard }: Readonly<Props>) {
  return (
    <div className={styles.stage} aria-hidden="true">
      {COLLAGE_TILE_SPECS.map((spec) => (
        <CollageMaskedTile
          key={spec.key}
          spec={spec}
          imageSrc={images[spec.key]}
          tileClass={TILE_CLASS_MAP[spec.key]}
        />
      ))}
      <ApplicationsTrustCard count={trustCard.count} label={trustCard.label} initials={trustCard.initials} />
    </div>
  );
}
