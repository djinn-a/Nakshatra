"use client";
// Single responsibility: Single editorial project card with hover zoom, pills, CTA, and optional Coming Soon overlay.

import { RELATED_BUTTON_SHADOW, type RelatedProjectItem } from "../constants/related-projects.data";
import { RelatedCardPills } from "./related-card-pills";
import { RelatedComingSoonOverlay } from "./related-coming-soon-overlay";

interface RelatedProjectCardProps {
  readonly project: RelatedProjectItem;
}

export function RelatedProjectCard({ project }: RelatedProjectCardProps) {
  const isComingSoon = Boolean(project.comingSoon);

  return (
    <article className="group relative aspect-[1.11] h-auto w-full max-w-[644px] overflow-hidden rounded-[8px] bg-stone-900 sm:aspect-auto sm:h-[580px] sm:rounded-[16px] has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-[var(--rp-accent)]">
      <img
        src={project.imageSrc}
        alt={project.imageAlt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
      <RelatedCardPills pills={project.pills} />

      <div aria-hidden={isComingSoon} className="absolute right-3 bottom-3 left-3 z-10 flex flex-col items-start justify-between gap-3 sm:right-6 sm:bottom-6 sm:left-6 lg:right-auto lg:w-[420px]">
        <div className="flex w-full flex-col items-start gap-2 pb-1 sm:gap-4">
          <h3 className="font-(family-name:--font-playfair) text-[16px] leading-[24px] font-bold text-white sm:text-[32px] sm:leading-[40px]">{project.title}</h3>
          <p className="w-full max-w-[208px] font-(family-name:--font-dm-sans) text-[10px] leading-[14px] font-normal text-white/95 sm:max-w-none sm:text-[16px] sm:leading-[24px]">{project.description}</p>
        </div>

        {!isComingSoon && (
          <a
            href="#explore"
            onClick={(event) => event.preventDefault()}
            style={{ boxShadow: RELATED_BUTTON_SHADOW }}
            className="inline-flex h-8 w-auto items-center justify-center rounded-[32px] bg-[var(--rp-accent)] px-3 py-1.5 font-(family-name:--font-dm-sans) text-[10px] leading-[16px] font-semibold text-[var(--rp-cta-text)] transition-all duration-150 group-hover:bg-[var(--rp-accent-hover)] active:scale-95 focus-visible:outline-none after:absolute after:inset-0 after:content-[''] sm:h-12 sm:w-[144px] sm:px-6 sm:py-3 sm:text-[16px] sm:leading-[24px]"
          >
            {project.ctaLabel}
            <span className="sr-only"> — {project.title}</span>
          </a>
        )}
      </div>

      {isComingSoon && <RelatedComingSoonOverlay label={project.title} />}
    </article>
  );
}
