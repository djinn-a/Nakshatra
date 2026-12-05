// Single responsibility: Sticky left editorial header with gold eyebrow hairline, Playfair H2, and DM Sans intro.

import styles from "../styles/lifestyle-editorial.module.css";

interface LifestyleHeaderProps {
  readonly tag: string;
  readonly titleLine1: string;
  readonly titleLine2: string;
  readonly description: string;
}

export function LifestyleHeader({ tag, titleLine1, titleLine2, description }: LifestyleHeaderProps) {
  const fullTitle = titleLine2.trim() ? `${titleLine1} ${titleLine2}` : titleLine1;

  return (
    <div className="col-span-1 flex flex-col lg:col-span-4">
      <div className={styles.stickyColumn}>
        <div className="mb-6 flex items-center justify-center gap-4 lg:justify-start">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-(--le-gold) transition-colors duration-300 lg:text-xs">
            {tag}
          </span>
          <div aria-hidden="true" className="h-px w-8 bg-(--le-gold) transition-colors duration-300" />
        </div>
        <h2 className="mb-[clamp(1.5rem,3vw,2rem)] text-center [font-family:var(--font-playfair)] text-[20px] leading-[28px] font-bold text-(--le-heading) transition-colors duration-300 sm:text-[clamp(2rem,3.2vw,3rem)] sm:leading-[1.1] lg:text-left lg:leading-[68px]">
          {fullTitle}
        </h2>
        <p className="mx-auto max-w-sm text-center [font-family:var(--font-dm-sans)] text-[16px] leading-[24px] font-normal text-(--le-intro) transition-colors duration-300 sm:text-[clamp(0.875rem,1.5vw,1rem)] sm:leading-relaxed lg:mx-0 lg:text-left">
          {description}
        </p>
      </div>
    </div>
  );
}
