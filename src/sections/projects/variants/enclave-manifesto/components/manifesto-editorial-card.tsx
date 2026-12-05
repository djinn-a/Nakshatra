// Single responsibility: Renders one container-responsive, theme-adaptive manifesto editorial article.

import { ENCLAVE_MANIFESTO_HERO, type ManifestoRelayChapter } from "../constants/enclave-manifesto.data";
import { DESKTOP_HEADING_LINES } from "../constants/enclave-manifesto.headings";
import eStyles from "../styles/enclave-manifesto-editorial.module.css";

interface ManifestoEditorialCardProps {
  readonly chapter: ManifestoRelayChapter;
}

export function ManifestoEditorialCard({ chapter }: Readonly<ManifestoEditorialCardProps>) {
  const headingTuple = DESKTOP_HEADING_LINES[chapter.index] ?? [chapter.heading, ""];

  return (
    <article className={eStyles.editorialArticle}>
      <div className={eStyles.mobileMeta}>
        <span className="font-(family-name:--font-dm-sans) text-[10px] font-medium tracking-[0.2em] uppercase" style={{ color: "var(--em-eyebrow)" }}>
          {chapter.eyebrow}
        </span>
        <span className={`${eStyles.mobileIndex} font-(family-name:--font-dm-sans) text-[10px] tracking-[0.16em] uppercase`} style={{ color: "var(--em-index)" }}>
          <strong className="font-medium" style={{ color: "var(--em-label)" }}>{ENCLAVE_MANIFESTO_HERO.sectionLabel}</strong> · {chapter.index}
        </span>
      </div>
      <h3 className={`${eStyles.editorialHeading} font-(family-name:--font-playfair)`}>
        <span className={eStyles.mobileHeading}>{chapter.heading}</span>
        <span className={eStyles.desktopHeading}>
          <span>{headingTuple[0]}</span>
          <br />
          <span>{headingTuple[1]}</span>
        </span>
      </h3>
      <p className={`${eStyles.editorialBody} font-(family-name:--font-dm-sans)`}>{chapter.body}</p>
      {chapter.specs && (
        <p className="mt-3.5 font-(family-name:--font-dm-sans) text-[9.5px] font-medium tracking-[0.16em] uppercase" style={{ color: "var(--em-eyebrow)" }}>
          {chapter.specs}
        </p>
      )}
    </article>
  );
}
