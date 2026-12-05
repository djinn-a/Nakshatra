// Single responsibility: Left content column (breadcrumb, heading, description, CTA) for PipeProductHero.
import type { PipeBreadcrumbItem } from "../constants/pipe-hero-defaults";
import styles from "../styles/pipe-hero.module.css";
import { PipeHeroBreadcrumb } from "./pipe-hero-breadcrumb";
import { SlingshotButton } from "./slingshot-button";

interface Props {
  title: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  breadcrumbItems: readonly PipeBreadcrumbItem[];
}

export function PipeHeroContent({ title, description, ctaText, ctaLink, breadcrumbItems }: Readonly<Props>) {
  return (
    <div className={styles.contentCol}>
      <PipeHeroBreadcrumb items={breadcrumbItems} />
      <div className={styles.copyStack}>
        <h1 className={styles.heading}>{title}</h1>
        <p className={styles.description}>{description}</p>
      </div>
      <div className={styles.ctaWrap}>
        <SlingshotButton href={ctaLink}>{ctaText}</SlingshotButton>
      </div>
    </div>
  );
}
