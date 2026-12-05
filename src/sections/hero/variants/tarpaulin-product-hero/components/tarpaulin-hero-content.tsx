"use client";
// Single responsibility: TarpaulinProductHero text column with adaptive breadcrumb, title, description & slingshot CTA.

import styles from "../styles/tarpaulin-hero-content.module.css";
import type { TarpaulinBreadcrumbItem } from "../utils/resolve-tarpaulin-hero-config";
import { TarpaulinHeroBreadcrumb } from "./tarpaulin-hero-breadcrumb";
import { TarpaulinSlingshotButton } from "./tarpaulin-slingshot-button";

interface Props {
  breadcrumbItems: readonly TarpaulinBreadcrumbItem[];
  title: string;
  description: string;
  ctaText: string;
  ctaHref: string;
}

export function TarpaulinHeroContent({ breadcrumbItems, title, description, ctaText, ctaHref }: Readonly<Props>) {
  return (
    <div className={styles.contentCol}>
      <TarpaulinHeroBreadcrumb items={breadcrumbItems} />
      <div className={styles.copyGroup}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
      </div>
      {ctaText && ctaHref ? (
        <div className={styles.ctaWrap}>
          <TarpaulinSlingshotButton href={ctaHref}>{ctaText}</TarpaulinSlingshotButton>
        </div>
      ) : null}
    </div>
  );
}
