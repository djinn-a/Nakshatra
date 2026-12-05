// Single responsibility: Adaptive frosted-glass pricing card with header, tactile CTA, and specs table.
import type { PricingSpecItem } from "../../../schema";
import card from "../styles/curtain-card.module.css";
import specsCss from "../styles/curtain-specs.module.css";
import { TactileCapsuleCta } from "./tactile-capsule-cta";

interface Props {
  eyebrow?: string;
  subtitle: string;
  price: string;
  priceNote?: string;
  ctaLabel: string;
  ctaHref?: string;
  specs: readonly PricingSpecItem[];
}

export function ValuationGlassCard({ eyebrow, subtitle, price, priceNote, ctaLabel, ctaHref, specs }: Props) {
  return (
    <article className={card.glassCard}>
      {eyebrow ? <span className={card.eyebrow}>{eyebrow}</span> : null}

      <div className={card.headerBlock}>
        <p className={card.subtitle}>{subtitle}</p>
        <h2 className={card.price}>{price}</h2>
        {priceNote ? <p className={card.priceNote}>{priceNote}</p> : null}
      </div>

      {ctaLabel ? <TactileCapsuleCta label={ctaLabel} href={ctaHref} /> : null}

      <dl className={specsCss.specsList}>
        {specs.map((spec, idx) => (
          <div
            key={spec.id || `${spec.label}-${idx}`}
            className={`${specsCss.specRow} ${idx < specs.length - 1 ? specsCss.specRowBorder : ""}`}
          >
            <dt className={specsCss.specLabel}>{spec.label}</dt>
            <dd className={specsCss.specValue}>{spec.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
